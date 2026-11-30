-- Hekaya finance refinement: independent unit cost for each product variant.
ALTER TABLE product_variants ADD COLUMN cost_price INTEGER;
