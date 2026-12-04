export const linuxChecksKey = "forge-linux-labs-v1";

export const linuxManual: Record<string, { usage: string; description: string; example: string }> = {
  pwd: { usage: "pwd", description: "Mostra o caminho absoluto do diretório atual.", example: "cd /unidade/js-01  →  pwd" },
  ls: { usage: "ls [-a] [-l] [caminho]", description: "Lista entradas. -l usa formato longo. -a inclui . e .. no Forge.", example: "ls -la /unidade/js-01" },
  cd: { usage: "cd [caminho]", description: "Muda de diretório. .. sobe um nível, ~ volta para casa e - alterna com o diretório anterior.", example: "cd /unidade/js-01  →  cd ..  →  cd -" },
  cat: { usage: "cat <arquivo>", description: "Mostra o conteúdo de um arquivo virtual do exercício. Pode receber caminho absoluto ou relativo.", example: "cat /unidade/js-01/classifyValue/enunciado" },
  history: { usage: "history", description: "Lista os comandos recentes da sessão. Use ↑ e ↓ para percorrê-los.", example: "pwd  →  ls  →  history" },
  clear: { usage: "clear", description: "Limpa a tela do terminal. Ctrl+L faz a mesma ação.", example: "ls  →  clear" },
};

export const linuxLabs = [
  { id: "01-localizacao", title: "Onde estou?", lines: ["Use pwd para descobrir seu caminho absoluto.", "Execute ls -la /unidade/js-01 e identifique . e ...", "Entre com cd /unidade/js-01 e confirme com pwd.", "Suba com cd .. e volte com cd -."] },
  { id: "02-caminhos", title: "Caminhos e arquivos", lines: ["Digite cd /unidade/js-01/class e pressione Tab. Confirme com Enter.", "Use ls para descobrir os arquivos virtuais.", "Leia cat enunciado.", "Suba com cd .. e leia o mesmo arquivo com cat classifyValue/enunciado."] },
  { id: "03-edicao", title: "Editar uma linha de comando", lines: ["Digite ls -la, use Ctrl+A para ir ao início e Ctrl+E para ir ao fim.", "Execute o comando. Pressione ↑ para recuperá-lo e edite o argumento.", "Use history para ver os comandos e Ctrl+L para limpar a saída.", "Use man cd para revisar os atalhos de navegação."] },
] as const;
