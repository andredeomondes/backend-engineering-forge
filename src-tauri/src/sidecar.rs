use std::{
    env, fs,
    net::TcpStream,
    path::{Path, PathBuf},
    sync::Mutex,
    time::Duration,
};

use reqwest::{Client, Method, Url};
use serde_json::Value;
use tauri::{AppHandle, Manager, State};
use tauri_plugin_dialog::DialogExt;
use tauri_plugin_shell::{
    process::{CommandChild, CommandEvent},
    ShellExt,
};

const TOKEN_HEADER: &str = "x-forge-desktop-token";

pub struct DesktopServer {
    child: Mutex<Option<CommandChild>>,
    started: tokio::sync::Mutex<bool>,
    client: Client,
    token: String,
    port: u16,
}

impl DesktopServer {
    pub fn new() -> Self {
        let port = env::var("FORGE_DESKTOP_PORT")
            .ok()
            .and_then(|value| value.parse().ok())
            .filter(|port| *port != 0)
            .unwrap_or(4320);

        Self {
            child: Mutex::new(None),
            started: tokio::sync::Mutex::new(false),
            client: Client::builder()
                .no_proxy()
                .redirect(reqwest::redirect::Policy::none())
                .timeout(Duration::from_secs(120))
                .build()
                .expect("Falha ao criar o cliente HTTP local"),
            token: uuid::Uuid::new_v4().to_string(),
            port,
        }
    }

    fn origin(&self) -> String {
        format!("http://127.0.0.1:{}", self.port)
    }

    pub fn stop(&self) {
        if let Some(child) = self.child.lock().expect("sidecar mutex").take() {
            let _ = child.kill();
        }
    }

    async fn launch(&self, app: &AppHandle, workspace: &Path) -> Result<(), String> {
        if TcpStream::connect_timeout(
            &([127, 0, 0, 1], self.port).into(),
            Duration::from_millis(300),
        )
        .is_ok()
        {
            return Err(format!(
                "A porta {} está em uso. Feche o processo que a utiliza e tente novamente.",
                self.port
            ));
        }

        let (mut events, child) = app
            .shell()
            .sidecar("forge-node")
            .map_err(|error| error.to_string())?
            .current_dir(workspace)
            .args(["tools/forge-web/server.js", "--desktop"])
            .env("FORGE_PORT", self.port.to_string())
            .env("FORGE_DESKTOP_TOKEN", &self.token)
            .spawn()
            .map_err(|error| format!("Falha ao iniciar o Node.js do ForgeOS. {error}"))?;

        *self.child.lock().expect("sidecar mutex") = Some(child);

        // The message is emitted by server.js only after its own listener is bound.
        let ready = tokio::time::timeout(Duration::from_secs(15), async {
            let mut last_error = String::new();
            while let Some(event) = events.recv().await {
                match event {
                    CommandEvent::Stdout(line) if line.trim_ascii() == b"FORGE_DESKTOP_READY" => {
                        return Ok(());
                    }
                    CommandEvent::Stderr(line) => {
                        let line = String::from_utf8_lossy(&line);
                        if last_error.len() < 1200 {
                            last_error.push_str(&line);
                            last_error.push('\n');
                        }
                    }
                    CommandEvent::Error(error) => return Err(error),
                    CommandEvent::Terminated(_) => break,
                    _ => {}
                }
            }
            Err(format!(
                "O Node.js do ForgeOS encerrou durante a inicialização. {}",
                last_error.trim()
            ))
        })
        .await;

        match ready {
            Ok(Ok(())) => {
                tauri::async_runtime::spawn(async move { while events.recv().await.is_some() {} });
                Ok(())
            }
            Ok(Err(error)) => {
                self.stop();
                Err(error)
            }
            Err(_) => {
                self.stop();
                Err("O Node.js do ForgeOS demorou para responder.".into())
            }
        }
    }
}

fn is_workspace(path: &Path) -> bool {
    path.join("tools/forge-web/server.js").is_file()
        && path.join("docs/curriculum/trilha.json").is_file()
}

#[tauri::command]
pub async fn desktop_start(
    app: AppHandle,
    server: State<'_, DesktopServer>,
    choose_workspace: bool,
) -> Result<bool, String> {
    let mut started = server.started.lock().await;
    if *started {
        return Ok(true);
    }

    let settings = app
        .path()
        .app_config_dir()
        .map_err(|error| error.to_string())?
        .join("workspace.txt");
    let workspace = if choose_workspace {
        let dialog = app
            .dialog()
            .file()
            .set_title("Escolher repositório do ForgeOS");
        let Some(folder) = dialog.blocking_pick_folder() else {
            return Ok(false);
        };
        Some(folder.into_path().map_err(|error| error.to_string())?)
    } else {
        env::current_dir()
            .ok()
            .and_then(|path| {
                path.ancestors()
                    .find(|candidate| is_workspace(candidate))
                    .map(Path::to_path_buf)
            })
            .or_else(|| fs::read_to_string(&settings).ok().map(PathBuf::from))
            .filter(|path| is_workspace(path))
    };
    let Some(workspace) = workspace else {
        return Ok(false);
    };

    if !is_workspace(&workspace) {
        return Err("Selecione a pasta raiz do repositório do ForgeOS.".into());
    }
    if !workspace
        .join("node_modules/express/package.json")
        .is_file()
    {
        return Err("As dependências do repositório estão ausentes. Rode npm ci nessa pasta e tente novamente.".into());
    }

    if choose_workspace {
        fs::create_dir_all(settings.parent().expect("settings directory"))
            .and_then(|()| fs::write(&settings, workspace.to_string_lossy().as_bytes()))
            .map_err(|error| format!("Falha ao salvar o repositório escolhido. {error}"))?;
    }

    server.launch(&app, &workspace).await?;
    *started = true;
    Ok(true)
}

#[tauri::command]
pub async fn desktop_api(
    server: State<'_, DesktopServer>,
    method: String,
    path: String,
    body: Option<String>,
) -> Result<Value, String> {
    let method = match method.as_str() {
        "GET" => Method::GET,
        "POST" => Method::POST,
        "PUT" => Method::PUT,
        "DELETE" => Method::DELETE,
        _ => return Err("Método indisponível na API local.".into()),
    };
    let origin = server.origin();
    let url = Url::parse(&format!("{origin}{path}")).map_err(|error| error.to_string())?;
    if !path.starts_with("/api/")
        || !url.path().starts_with("/api/")
        || url.origin().ascii_serialization() != origin
        || url.fragment().is_some()
    {
        return Err("Endereço indisponível na API local.".into());
    }

    if !*server.started.lock().await {
        return Err("O Node.js do ForgeOS ainda está iniciando.".into());
    }

    let mut request = server
        .client
        .request(method, url)
        .header(TOKEN_HEADER, &server.token);
    if let Some(body) = body {
        request = request
            .header("Content-Type", "application/json")
            .body(body);
    }
    let response = request
        .send()
        .await
        .map_err(|_| "O Node.js do ForgeOS está indisponível. Reabra o aplicativo.")?;

    let status = response.status();
    let data: Value = response
        .json()
        .await
        .map_err(|_| format!("A API local devolveu uma resposta inválida ({status})."))?;
    if !status.is_success() {
        return Err(data["error"]
            .as_str()
            .unwrap_or("A operação não foi concluída.")
            .into());
    }
    Ok(data)
}
