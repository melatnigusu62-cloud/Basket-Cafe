CREATE TABLE IF NOT EXISTS cafe_orders (
  id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  order_type text NOT NULL CHECK (order_type IN ('dine-in','takeaway')),
  table_number text,
  customer_name text,
  phone text,
  total numeric(12,2) NOT NULL,
  status text NOT NULL DEFAULT 'new' CHECK (status IN ('new','completed')),
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS cafe_order_items (
  id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  order_id integer NOT NULL REFERENCES cafe_orders(id),
  menu_item_id integer NOT NULL REFERENCES menu_items(id),
  item_name text NOT NULL,
  unit_price numeric(10,2) NOT NULL,
  quantity integer NOT NULL CHECK (quantity > 0)
);
