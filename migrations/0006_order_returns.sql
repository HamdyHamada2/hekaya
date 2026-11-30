-- Hekaya: order-linked partial returns and inventory restocking audit.
CREATE TABLE IF NOT EXISTS order_returns (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  order_id INTEGER NOT NULL REFERENCES orders(id) ON DELETE RESTRICT,
  product_id INTEGER NOT NULL REFERENCES products(id) ON DELETE RESTRICT,
  variant_id INTEGER REFERENCES product_variants(id) ON DELETE RESTRICT,
  quantity INTEGER NOT NULL CHECK (quantity > 0),
  reason TEXT NOT NULL DEFAULT '',
  stock_restored INTEGER NOT NULL DEFAULT 0 CHECK (stock_restored IN (0,1)),
  employee_id INTEGER REFERENCES users(id) ON DELETE SET NULL,
  created_at INTEGER NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_order_returns_order
ON order_returns(order_id, created_at DESC);

CREATE INDEX IF NOT EXISTS idx_order_returns_product
ON order_returns(product_id, variant_id, created_at DESC);
