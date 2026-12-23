CREATE TABLE cart(
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  cart_quantity INT DEFAULT 0 check (cart_quantity >= 0)
);

CREATE TABLE cart_products(
  cart_id UUID REFERENCES users(id),
  product_id UUID REFERENCES products(id),
  PRIMARY KEY (cart_id, product_id)
)
