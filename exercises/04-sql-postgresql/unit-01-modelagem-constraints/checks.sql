\set ON_ERROR_STOP on
SET search_path TO sql_01;

DO $$
DECLARE
  table_count integer;
  fk_count integer;
  check_count integer;
  unique_count integer;
BEGIN
  SELECT count(*) INTO table_count
  FROM information_schema.tables
  WHERE table_schema = 'sql_01'
    AND table_name IN ('customers', 'products', 'orders', 'order_items');
  IF table_count <> 4 THEN
    RAISE EXCEPTION 'Esperadas 4 tabelas; encontradas %.', table_count;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_schema = 'sql_01' AND table_name = 'customers'
      AND column_name = 'email' AND is_nullable = 'NO'
  ) THEN RAISE EXCEPTION 'customers.email deve ser NOT NULL.'; END IF;

  SELECT count(*) INTO fk_count
  FROM information_schema.table_constraints
  WHERE constraint_schema = 'sql_01' AND constraint_type = 'FOREIGN KEY';
  IF fk_count < 3 THEN RAISE EXCEPTION 'Esperadas ao menos 3 foreign keys.'; END IF;

  SELECT count(*) INTO check_count
  FROM information_schema.table_constraints
  WHERE constraint_schema = 'sql_01' AND constraint_type = 'CHECK';
  IF check_count < 3 THEN RAISE EXCEPTION 'Esperadas constraints CHECK para status, quantidade e preço.'; END IF;

  SELECT count(*) INTO unique_count
  FROM (
    SELECT tc.table_name, tc.constraint_name
    FROM information_schema.table_constraints tc
    JOIN information_schema.key_column_usage kcu
      ON kcu.constraint_catalog = tc.constraint_catalog
     AND kcu.constraint_schema = tc.constraint_schema
     AND kcu.constraint_name = tc.constraint_name
     AND kcu.table_name = tc.table_name
    WHERE tc.constraint_schema = 'sql_01'
      AND tc.constraint_type IN ('UNIQUE', 'PRIMARY KEY')
    GROUP BY tc.table_name, tc.constraint_name
    HAVING (tc.table_name = 'customers' AND array_agg(kcu.column_name::text ORDER BY kcu.column_name) = ARRAY['email'])
        OR (tc.table_name = 'products' AND array_agg(kcu.column_name::text ORDER BY kcu.column_name) = ARRAY['sku'])
        OR (tc.table_name = 'order_items' AND array_agg(kcu.column_name::text ORDER BY kcu.column_name) = ARRAY['order_id', 'product_id'])
  ) AS uniqueness_rules;
  IF unique_count < 3 THEN RAISE EXCEPTION 'Esperadas unicidades para email, sku e item do pedido.'; END IF;
END $$;

BEGIN;
DO $$
BEGIN
  BEGIN
    INSERT INTO products (sku, name, price_cents) VALUES ('INVALID', 'Inválido', -1);
    RAISE EXCEPTION 'Preço negativo foi aceito.';
  EXCEPTION WHEN check_violation THEN NULL;
  END;
END $$;
ROLLBACK;

SELECT 'sql-01: verificações verdes' AS result;

