# Rotas protegidas e sessão

> **Pergunta central:** como mostro telas diferentes por endereço e impeço quem não entrou de ver o que não deve?

## Ideia central

No front, **rotas** ligam um endereço (`/chamados/12`) a um componente. Uma rota protegida verifica se existe uma **sessão** e, se não houver, manda para `/entrar` guardando o destino. A proteção do front é só **experiência de uso**: quem decide o acesso é o servidor, que recusa com 401 (não autenticado) ou 403 (sem permissão). A sessão costuma viver num **cookie httpOnly** que o JavaScript não lê, o que reduz o risco de roubo por XSS.

## Modelo mental

```mermaid
sequenceDiagram
  actor U as Usuário
  participant F as Front (router)
  participant A as API
  U->>F: abre /chamados
  F->>A: GET /me (cookie de sessão)
  alt sessão válida
    A-->>F: 200 { id, role }
    F-->>U: mostra a lista
  else sem sessão
    A-->>F: 401
    F-->>U: redireciona para /entrar?voltar=/chamados
  end
  U->>F: envia e-mail e senha
  F->>A: POST /sessions
  A-->>F: 204 + Set-Cookie: sid (httpOnly, Secure, SameSite)
  F-->>U: volta para /chamados
```

## Na prática

```tsx
// React Router v6/v7
function RequireAuth({ children, role }: { children: ReactNode; role?: "agent" | "requester" }) {
  const session = useSession();                    // hook que chama GET /me
  const location = useLocation();
  if (session.state === "loading") return <p role="status">Verificando sessão…</p>;
  if (session.state === "anonymous")
    return <Navigate to={`/entrar?voltar=${encodeURIComponent(location.pathname)}`} replace />;
  if (role && session.user.role !== role) return <p role="alert">Você não tem acesso a esta área.</p>;
  return <>{children}</>;
}

const router = createBrowserRouter([
  { path: "/entrar", element: <LoginPage /> },
  { path: "/chamados", element: <RequireAuth><TicketsPage /></RequireAuth> },
  { path: "/painel", element: <RequireAuth role="agent"><AgentPanel /></RequireAuth> },
]);
```

1. Tenha uma única fonte da sessão (`GET /me`) e trate o "verificando".
2. Guarde para onde a pessoa queria ir e volte para lá depois do login.
3. Trate 401 em qualquer chamada: a sessão pode expirar no meio do uso.
4. Esconder um botão não protege nada. A API confere o papel em cada rota.

> [!DICA]
> No TicketAtlas, o solicitante vê os próprios chamados e o atendente muda status. Escreva um teste de API para cada recusa (401 e 403) antes de criar as telas.

> [!ATENCAO]
> Token em `localStorage` pode ser lido por qualquer script injetado na página. Prefira cookie httpOnly com `SameSite` e proteção contra CSRF.

## Como fica a tela

![Os estados que toda tela precisa ter](../../telas/ticketatlas-estados.png)

As telas com medidas estão em [Telas do front](../../telas/README.md). Siga o conteúdo e os estados; o estilo pode ser seu.

## Exercício

Agora é com você. Abra a aba **Exercício** desta aula ou edite `exercises/20-pratica/f43/f06-rotas-autenticacao/`. Os testes começam falhando e só passam com o seu código:

```sh
cd exercises/20-pratica
npm run teste -- f06-rotas-autenticacao
```

## Erros comuns

- Confiar no front para autorizar.
- Piscar a tela protegida antes de checar a sessão.
- Perder o destino e sempre mandar para a página inicial.
- Não tratar a sessão expirada no meio do uso.

## Teste-se

1. Qual a diferença entre 401 e 403?
2. Por que a rota protegida no front não é segurança?
3. Que vantagem o cookie httpOnly tem sobre `localStorage`?

## Para registrar no seu resumo

- Rota protegida = experiência; servidor = segurança.
- Sessão por cookie httpOnly; `GET /me` como fonte.
- 401 → entrar de novo; 403 → sem permissão.

## Gabarito

1. 401: não autenticado. 403: autenticado, mas sem permissão.
2. Porque o código do front pode ser alterado ou contornado chamando a API direto; só o servidor garante o acesso.
3. O JavaScript da página não consegue ler o cookie, então um XSS não rouba a sessão diretamente.
