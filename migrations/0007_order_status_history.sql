-- Hekaya: auditable order status changes.
CREATE TABLE IF NOT EXISTS order_status_history (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  order_id INTEGER NOT NULL REFERENCES orders(id) ON DELETE RESTRICT,
  old_status TEXT NOT NULL,
  new_status TEXT NOT NULL,
  changed_by INTEGER REFERENCES users(id) ON DELETE SET NULL,
  note TEXT NOT NULL DEFAULT '',
  created_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_order_status_history_order
ON order_status_history(order_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_order_status_history_employee
ON order_status_history(changed_by, created_at DESC);

-- Preserve a clearly marked starting snapshot for orders that existed before audit history.
INSERT INTO order_status_history(order_id,old_status,new_status,changed_by,note,created_at)
SELECT o.id,'unknown',o.status,NULL,'الحالة المسجلة عند تفعيل سجل التغييرات',CAST(strftime('%s','now') AS INTEGER)*1000
FROM orders o
WHERE NOT EXISTS (SELECT 1 FROM order_status_history h WHERE h.order_id=o.id);
