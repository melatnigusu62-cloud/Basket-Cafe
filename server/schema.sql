CREATE TABLE IF NOT EXISTS categories (
  id text PRIMARY KEY,
  title text NOT NULL,
  label text NOT NULL,
  description text NOT NULL,
  image text NOT NULL,
  image_alt text NOT NULL,
  sort_order integer NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS menu_items (
  id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  category_id text NOT NULL REFERENCES categories(id),
  name text NOT NULL,
  price numeric(10,2),
  available boolean NOT NULL DEFAULT true,
  sort_order integer NOT NULL DEFAULT 0,
  UNIQUE (category_id, name)
);
