type Usuario = { userId: number; role: string };
type Tool = { description: string; inputSchema: object; roles: string[]; run(args: any, usuario: Usuario): Promise<unknown> };

export function criarServidor({ nome, versao, tools }: { nome: string; versao: string; tools: Record<string, Tool> }) {
  return async function tratar(texto: string, usuario: Usuario): Promise<any> {
throw new Error("Escreva esta parte");
  };
}
