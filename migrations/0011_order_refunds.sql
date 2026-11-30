-- Hekaya: auditable partial and full customer refunds.
CREATE TABLE IF NOT EXISTS order_refunds (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  order_id INTEGER NOT NULL REFERENCES orders(id) ON DELETE RESTRICT,
  amount INTEGER NOT NULL CHECK (amount > 0),
  reason TEXT NOT NULL DEFAULT '',
  employee_id INTEGER REFERENCES users(id) ON DELETE SET NULL,
  external_reference TEXT NOT NULL DEFAULT '',
  created_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_order_refunds_order ON order_refunds(order_id,created_at DESC);
CREATE INDEX IF NOT EXISTS idx_order_refunds_employee ON order_refunds(employee_id,created_at DESC);
