ALTER TABLE products
ADD COLUMN category_id uuid NOT NULL REFERENCES categories(id);