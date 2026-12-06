for (const n of [4, 8, 16]) {
  const pedidos = Array.from({length: n}, (_, i) => i + 1);
  const primeiro = pedidos[0];
  let visitas = 0;
  let duplas = 0;
  for (let i = 0; i < pedidos.length; i++) visitas++;
  for (let i = 0; i < pedidos.length; i++) {
    for (let j = i + 1; j < pedidos.length; j++) duplas++;
  }
  console.log({n, acesso: primeiro === undefined ? 0 : 1, visitas, duplas});
}
