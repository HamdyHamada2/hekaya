-- Hekaya: optional notification email for guest orders.
ALTER TABLE orders ADD COLUMN customer_email TEXT NOT NULL DEFAULT '';
CREATE INDEX IF NOT EXISTS idx_orders_customer_email ON orders(customer_email) WHERE customer_email <> '';
