// Rode na raiz do Forge: node --test projects/04-postgres-marketplace-lab/tests/marketplace.test.js
// Usa um PostgreSQL embutido. Antes, uma vez: npm install em exercises/20-pratica.
import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import test, { before } from "node:test";
import { novoBanco } from "../../../exercises/20-pratica/_apoio/banco.js";

const read = (path) => {
  const file = new URL(`../${path}`, import.meta.url);
  assert.ok(existsSync(file), `crie ${path}`);
  return readFileSync(file, "utf8");
};
const migrations = readdirSync(new URL("../migrations/", import.meta.url)).filter((name) => /^\d{3}_.*\.sql$/.test(name)).sort();
let db;
before(async () => {
  db = await novoBanco();
  for (const name of migrations) await db.exec(read(`migrations/${name}`));
});
const one = async (sql, params) => (await db.query(sql, params)).rows[0];
async function product(sku, cents, available) {
  const { id } = await one("INSERT INTO products (sku, name, price_cents) VALUES ($1, $1, $2) RETURNING id", [sku, cents]);
  await db.query("INSERT INTO inventory (product_id, available) VALUES ($1, $2)", [id, available]);
  return id;
}
const customer = async (email) => (await one("INSERT INTO customers (email, name) VALUES ($1, 'Teste') RETURNING id", [email])).id;

test("as migrations sobem do zero, na ordem, uma por mudança", () => {
  assert.ok(migrations.length >= 3, "crie pelo menos 3 migrations, como 001_customers.sql");
});

test("o banco recusa dado inválido, sem ajuda da aplicação", async () => {
  await customer("dup@x.com");
  await assert.rejects(customer("dup@x.com"), /unique/i);
  await assert.rejects(product("p-zero", 0, 1), /check/i);
  await assert.rejects(product("p-neg", 100, -1), /check/i);
  await assert.rejects(db.query("INSERT INTO orders (customer_id) VALUES (999999)"), /foreign key/i);
});

test("a seed roda duas vezes e chega no mesmo lugar", async () => {
  const count = () => one("SELECT (SELECT count(*) FROM products) AS p, (SELECT count(*) FROM orders) AS o");
  await db.exec(read("seeds/seed.sql"));
  const first = await count();
  await db.exec(read("seeds/seed.sql"));
  assert.deepEqual(await count(), first);
  assert.ok(Number(first.p) > 0);
});

// queries/create_order.sql recebe ($1 cliente, $2 produto, $3 quantidade) e devolve o id.
// Sem estoque, não devolve linha e não muda nada.
test("criar pedido baixa o estoque, guarda o preço do dia e recusa o que falta", async () => {
  const sql = read("queries/create_order.sql");
  const [who, item] = [await customer("ana@x.com"), await product("p-1", 1500, 2)];
  const order = await one(sql, [who, item, 2]);
  assert.ok(order?.id);
  assert.equal(await one(sql, [who, item, 1]), undefined);
  assert.equal((await one("SELECT available FROM inventory WHERE product_id = $1", [item])).available, 0);
  assert.equal((await one("SELECT count(*)::int AS n FROM orders WHERE customer_id = $1", [who])).n, 1);
  await db.query("UPDATE products SET price_cents = 9900 WHERE id = $1", [item]);
  assert.equal((await one("SELECT unit_price_cents FROM order_items WHERE order_id = $1", [order.id])).unit_price_cents, 1500);
});

// queries/catalog_page.sql recebe ($1 último id visto, $2 tamanho da página).
test("o catálogo pagina sem repetir nem pular, mesmo com produto novo no meio", async () => {
  const sql = read("queries/catalog_page.sql");
  for (let i = 0; i < 5; i += 1) await product(`cat-${i}`, 100, 1);
  const expected = (await db.query("SELECT id FROM products ORDER BY id")).rows.map((r) => r.id);
  const seen = [];
  for (let cursor = 0; ; ) {
    const { rows } = await db.query(sql, [cursor, 2]);
    if (!rows.length) break;
    seen.push(...rows.map((r) => r.id));
    cursor = rows.at(-1).id;
    if (seen.length === 2) expected.push(await product("chegou-agora", 100, 1));
  }
  assert.deepEqual(seen, expected);
});
