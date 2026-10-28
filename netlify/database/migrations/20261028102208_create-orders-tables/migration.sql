CREATE TABLE orders (
  id BIGSERIAL PRIMARY KEY,
  reference TEXT NOT NULL UNIQUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  customer_name TEXT NOT NULL,
  customer_phone TEXT NOT NULL,
  customer_email TEXT,
  delivery_zone TEXT NOT NULL,
  delivery_fee INTEGER NOT NULL DEFAULT 0,
  delivery_address TEXT,
  notes TEXT,
  subtotal INTEGER NOT NULL,
  total INTEGER NOT NULL,
  status TEXT NOT NULL DEFAULT 'new',
  payment_status TEXT NOT NULL DEFAULT 'unpaid',
  payment_method TEXT,
  payment_reference TEXT
);

CREATE TABLE order_items (
  id BIGSERIAL PRIMARY KEY,
  order_id BIGINT NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  product_slug TEXT NOT NULL,
  product_name TEXT NOT NULL,
  size TEXT,
  unit_price INTEGER NOT NULL,
  quantity INTEGER NOT NULL
);

CREATE INDEX orders_created_at_idx ON orders (created_at DESC);
CREATE INDEX order_items_order_id_idx ON order_items (order_id);