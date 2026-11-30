-- Hekaya: verified-purchase product reviews with moderation.
CREATE TABLE IF NOT EXISTS product_reviews (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  product_id INTEGER NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  order_id INTEGER NOT NULL REFERENCES orders(id) ON DELETE RESTRICT,
  rating INTEGER NOT NULL CHECK (rating BETWEEN 1 AND 5),
  review TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending','approved','rejected')),
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL,
  UNIQUE(product_id,user_id)
);
CREATE INDEX IF NOT EXISTS idx_product_reviews_public
ON product_reviews(product_id,status,created_at DESC);
CREATE INDEX IF NOT EXISTS idx_product_reviews_user
ON product_reviews(user_id,created_at DESC);
CREATE INDEX IF NOT EXISTS idx_product_reviews_moderation
ON product_reviews(status,created_at DESC);
