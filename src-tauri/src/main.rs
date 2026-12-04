#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

mod sidecar;

use sidecar::{desktop_api, desktop_start, DesktopServer};
use tauri::Manager;

fn main() {
    tauri::Builder::default()
        .plugin(tauri_plugin_dialog::init())
        .plugin(tauri_plugin_shell::init())
        .manage(DesktopServer::new())
        .invoke_handler(tauri::generate_handler![desktop_start, desktop_api])
        .build(tauri::generate_context!())
        .expect("Falha ao carregar o ForgeOS")
        .run(|app, event| {
            if matches!(event, tauri::RunEvent::Exit) {
                app.state::<DesktopServer>().stop();
            }
        });
}
