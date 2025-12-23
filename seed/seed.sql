CREATE TABLE IF NOT EXISTS items (
id serial PRIMARY KEY,
name text NOT NULL,
created_at timestamp DEFAULT now()
);


-- Заполнить 50 000 записей быстро
INSERT INTO items (name)
SELECT 'Item #' || g
FROM generate_series(1,50000) as g;