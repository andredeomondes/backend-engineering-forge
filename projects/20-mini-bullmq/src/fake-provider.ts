export interface SummaryProvider {
  summarize(text: string): Promise<string>;
}

/** Falha as primeiras `failures` vezes e depois responde. */
export class FakeProvider implements SummaryProvider {
  calls = 0;
  private readonly failures: number;
  constructor(failures = 0) {
    this.failures = failures;
  }

  async summarize(text: string): Promise<string> {
    this.calls += 1;
    if (this.calls <= this.failures) throw new Error("Provedor indisponível");
    return `Resumo: ${text.slice(0, 40)}`;
  }
}
