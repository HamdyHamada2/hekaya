-- Hekaya finance foundation: operating expenses and sale-time unit cost snapshots.
ALTER TABLE inventory_movements ADD COLUMN unit_cost INTEGER;
CREATE TABLE IF NOT EXISTS expenses (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  category TEXT NOT NULL,
  description TEXT NOT NULL,
  amount INTEGER NOT NULL CHECK (amount > 0),
  expense_date INTEGER NOT NULL,
  employee_id INTEGER REFERENCES users(id) ON DELETE SET NULL,
  created_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_expenses_date ON expenses(expense_date DESC);
CREATE INDEX IF NOT EXISTS idx_expenses_category_date ON expenses(category,expense_date DESC);
CREATE INDEX IF NOT EXISTS idx_inventory_movements_sale_cost ON inventory_movements(movement_type,created_at,order_id);
