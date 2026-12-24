type Item = { mensagem: unknown; repetida: boolean };
type Entrega = Item & { ack(): void; nack(recolocar: boolean): void };

export class Broker {
// Seu broker aqui.
}
