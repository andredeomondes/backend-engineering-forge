// formation-plan.json is the canonical subject/session inventory. Generated
// Markdown remains reviewable and is checked against this source by system tests.
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const base = new URL("../../docs/curriculum/", import.meta.url);
export function renderFormation() {
  const plan = JSON.parse(readFileSync(new URL("formation-plan.json", base), "utf8"));
  const row = (value) => String(value).replaceAll("|", "/").replaceAll("\n", " ");
  const map = new Map(plan.days.map((day) => [day.id, day.number]));
  const sessionHeader = "| Dia | Foco principal | Rotação e entrega | Inglês falado (20 min) |\n|---|---|---|---|\n";
  let schedule = `# Roteiro de ${plan.totalDays} dias de estudo (legado)\n\n` +
    "> **Legado.** Desde a [ADR 0007](../adr/0007-ai-engineer-ts-python.md) o eixo é a trilha (`trilha.json`): " +
    "trilhas paralelas que se encaixam em checkpoints e estações. Este roteiro fica como referência histórica.\n\n" +
    `Núcleo: **${plan.coreDays} sessões / ${plan.coreTechnicalHours} h técnicas**. ` +
    `Aprofundamento: **${plan.totalDays-plan.coreDays} sessões / ${plan.advancedTechnicalHours} h**. ` +
    `Total: **${plan.technicalHours} h técnicas**, mais **${plan.englishMinutes/60} h de inglês**.\n\n` +
    "Dias são posições de estudo, não datas. São seis sessões de 2 h e uma de 3 h por ciclo de sete dias. " +
    "Se precisar dividir a sessão, retome a mesma atividade; não comprima conteúdos.\n\n" +
    "Fonte: [matriz completa](formation-map.md), [inventário auditado](module-audit.md) e formation-plan.json. " +
    "Aula curta → missões → projeto guiado → variação própria → revisão. " +
    "Use 10 min de revisão, 20 min de teoria e o restante em prática/testes, reservando os últimos 10 min para A4. " +
    "Inglês por voz: 2 min de preparação, 15 min de conversa e 3 min de correção, à parte.\n\n" +
    "O painel mostra tópicos, entrega, evidência, classificador, unidades e disponibilidade. " +
    "Brief planejado não significa aula pronta. Consulte [teoria e classificador](theory-notebook.md). " +
    "Prepare exercícios somente para a unidade atual e até duas seguintes; não altere exercícios concluídos.\n\n" +
    "Atividades antigas preservam identidade e marcações por migração explícita; " +
    "a [versão de 379 dias](archive/study-sessions-379.md) é histórica. " +
    "Go, .NET, Next.js e demais escolhas têm roteiros próprios ao final. " +
    "MuleSoft/Salesforce admite simulador ou revisão de pendências. " +
    "Algoritmos usa o [ciclo paralelo](algorithm-practice.md), substituindo parte da prática quando necessário.\n\n";
  let previous = "";
  for (const [index, day] of plan.days.entries()) {
    if (day.block !== previous) {
      const end = plan.days.findIndex((entry, offset) => offset > index && entry.block !== day.block);
      const group = plan.days.slice(index, end < 0 ? undefined : end);
      schedule += `## Dias ${group[0].number}–${group.at(-1).number} · ${day.block}\n\n` + sessionHeader;
      previous = day.block;
    }
    schedule += `| ${day.number} | ${row(day.focus)} | ${row(day.practice)} | ${row(day.english)} |\n`;
  }
  schedule += "\n## Extensões opcionais — sequência por escolha\n\nNão entram no denominador dos dias principais. Planeje a carga antes de ativar uma extensão.\n\n";
  for (const branch of plan.extensions) {
    schedule += `### ${branch.title}\n\n| Sessão | Assunto | Prática e evidência |\n|---|---|---|\n`;
    for (const session of branch.sessions) schedule += `| ${session.number} | ${session.focus} | ${session.practice} ${session.evidence} |\n`;
    schedule += "\n";
  }
  let matrix = "# Matriz completa da formação\n\n" +
    "Fonte canônica: formation-plan.json. Java/Spring principal; TS/NestJS segunda stack; React web; " +
    "Python aplicado e C para fundamentos. Números de módulo não substituem os IDs existentes. " +
    "Pré-requisitos orientam estudo, sem bloquear acesso. Unidades preparadas têm enunciado/testes; " +
    "aplicações e novos laboratórios permanecem planejados até sua preparação.\n\n";
  for (const module of plan.modules) {
    const numbers = module.sessionIds.map((id) => map.get(id)).sort((a,b) => a-b);
    const inventory = plan.inventory.filter((unit) => module.unitIds.includes(unit.id));
    matrix += `## ${module.number}. ${module.title}\n\n` +
      `**Eixo:** ${module.mode}. **Fase do painel:** ${module.phase}. **Material:** ${module.delivery}\n\n` +
      `**Pré-requisitos recomendados:** ${module.prerequisites.join(", ") || "conforme projeto e diagnóstico"}.\n\n` +
      `**Sessões relacionadas:** ${numbers.join(", ") || "extensão por escolha ou prática recorrente"}.\n\n` +
      module.topics.map((topic) => `- ${topic}`).join("\n") + "\n\n" +
      `**Unidades existentes:** ${inventory.map((unit) => `${unit.id} (${unit.missions} missões)`).join(", ") || "sem unidade própria preparada"}.\n\n` +
      `**Evidência:** ${module.evidence}\n\n`;
  }
  let audit = "# Auditoria de módulos e exercícios\n\n" +
    "Inventário de arquivos em 22/11/2026. Preparado descreve presença de material, não aprovação ou conclusão do aluno. " +
    "Os exercícios futuros podem falhar intencionalmente. Código e testes existentes foram preservados.\n\n" +
    "| Stack | Unidades | Missões | Avaliação de cobertura |\n|---|---:|---:|---|\n";
  const assessments = {
    javascript: "27 unidades cobrem a ementa da linguagem; prática de projeto e revisões continuam necessárias.",
    typescript: "8 unidades, não 7; 128 missões cobrem fundamentos e tipos avançados. Aplicações profissionais estão no roteiro e na Fase 31.",
    node: "7 unidades cobrem runtime, I/O e HTTP; cliente e CRUD sem framework receberam sessões próprias.",
    java: "3 unidades são uma base parcial. I/O, exceções, dinheiro/datas, JDBC e HTTP têm catálogo antes de Spring; não são exercícios já entregues.",
    sql: "8 unidades. Catálogo de missões agora independente dos comentários TODO do aluno.",
    dsa: "Unidade inicial e ciclo paralelo de 60 sessões; futuro material preparado por aproximação.",
  };
  for (const track of Object.keys(assessments)) {
    const units = plan.inventory.filter((unit) => unit.track === track);
    audit += `| ${track} | ${units.length} | ${units.reduce((total,unit) => total+unit.missions,0)} | ${assessments[track]} |\n`;
  }
  audit += "\nLinux operacional, C, Java sem Spring, IaC e aplicações TS possuem novos nós de catálogo no painel. " +
    "Não foram geradas soluções ou suítes fictícias para unidades distantes. " +
    "A matriz completa permite consultar tópicos e navegar para o dia e a unidade preparados.\n\n" +
    "| ID | Unidade preparada | Missões | Diretório |\n|---|---|---:|---|\n";
  for (const unit of plan.inventory) audit += `| ${unit.id} | ${row(unit.title)} | ${unit.missions} | ${unit.path} |\n`;
  for (const [name, content] of [["study-sessions.md",schedule],["formation-map.md",matrix],["module-audit.md",audit]]) {
    writeFileSync(new URL(name,base),content.trimEnd()+"\n");
  }
  writeFileSync(new URL("formation-progress.json",base),JSON.stringify({
    totalDays:plan.totalDays, coreDays:plan.coreDays, modules:plan.modules.length,
    technicalHours:plan.technicalHours,
    legacyToCurrent:Object.fromEntries(plan.days.filter((day)=>day.legacyDay!==null).map((day)=>[day.legacyDay,day.number])),
  },null,2)+"\n");
  return plan;
}
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const plan = renderFormation();
  process.stdout.write(`Matriz com ${plan.modules.length} módulos; roteiro com ${plan.totalDays} sessões.\n`);
}
