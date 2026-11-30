-- Hekaya: optional product/category targeting for promotion coupons.
CREATE TABLE IF NOT EXISTS coupon_targets (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  coupon_code TEXT NOT NULL REFERENCES coupons(code) ON DELETE CASCADE,
  target_type TEXT NOT NULL CHECK (target_type IN ('product','category')),
  target_id INTEGER NOT NULL CHECK (target_id > 0),
  created_at INTEGER NOT NULL,
  UNIQUE(coupon_code,target_type,target_id)
);
CREATE INDEX IF NOT EXISTS idx_coupon_targets_coupon
ON coupon_targets(coupon_code,target_type,target_id);
CREATE INDEX IF NOT EXISTS idx_coupon_targets_lookup
ON coupon_targets(target_type,target_id,coupon_code);
