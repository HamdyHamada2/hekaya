-- Hekaya: coupon start dates and maximum discount caps.
ALTER TABLE coupons ADD COLUMN starts_at INTEGER NOT NULL DEFAULT 0;
ALTER TABLE coupons ADD COLUMN max_discount INTEGER NOT NULL DEFAULT 0;
