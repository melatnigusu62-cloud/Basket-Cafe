ALTER TABLE menu_items ADD COLUMN IF NOT EXISTS description text;
ALTER TABLE menu_items ADD COLUMN IF NOT EXISTS ingredients text;
ALTER TABLE menu_items ADD COLUMN IF NOT EXISTS spice_level text;
ALTER TABLE menu_items ADD COLUMN IF NOT EXISTS color text;
ALTER TABLE menu_items ADD COLUMN IF NOT EXISTS image text;

INSERT INTO categories (id,title,label,description,image,image_alt,sort_order)
VALUES ('meals','Signature meals','Meals','Hearty café meals.','/assets/burger.jpg','Burger and fries',0)
ON CONFLICT (id) DO NOTHING;

INSERT INTO menu_items (category_id,name,price,description,ingredients,spice_level,color,image,sort_order) VALUES
('meals','Basket Burger',420,'Grilled beef burger with fries.','Beef, bun, cheese, lettuce, tomato, potato','Mild','Golden brown','/assets/burger.jpg',1),
('meals','Margherita Pizza',480,'Tomato and cheese pizza with basil.','Pizza dough, tomato, mozzarella, basil','Mild','Red and golden','/assets/pizza.jpg',2),
('meals','Garden Salad',260,'A fresh mixed vegetable salad.','Lettuce, tomato, cucumber, avocado, dressing','No heat','Fresh green','/assets/salad.jpg',3),
('cold','Orange Juice',180,'Fresh citrus juice.','Orange','No heat','Orange','/assets/juice.jpg',4),
('cold','Fruit Smoothie',240,'Blended fruit smoothie.','Banana, seasonal fruit, yogurt','No heat','Pink','/assets/smoothie.jpg',5),
('cold','Iced Latte',220,'Chilled espresso with milk.','Espresso, milk, ice','No heat','Caramel','/assets/latte.jpg',1),
('coffee','Cappuccino',150,'Espresso with steamed milk and foam.','Espresso, milk','No heat','Cream and brown','/assets/latte-art.jpg',2),
('coffee','Espresso',100,'A concentrated coffee shot.','Coffee','No heat','Dark brown','/assets/espresso.jpg',1),
('coffee','Caffè latte',160,'Espresso with steamed milk.','Espresso, milk','No heat','Caramel','/assets/latte-art.jpg',3),
('coffee','Macchiato',120,'Espresso with a little milk foam.','Espresso, milk','No heat','Brown','/assets/espresso.jpg',4),
('cold','Iced coffee',180,'Coffee served over ice.','Coffee, ice','No heat','Dark brown','/assets/latte.jpg',2),
('cold','Cold brew',190,'Slow-steeped chilled coffee.','Coffee, water, ice','No heat','Amber brown','/assets/latte.jpg',3),
('bakes','Croissant',130,'Buttery flaky pastry.','Wheat flour, butter, milk','No heat','Golden','/assets/pastry.jpg',1),
('bakes','Chocolate pastry',160,'Pastry with chocolate filling.','Wheat flour, butter, chocolate','No heat','Golden brown','/assets/pastry.jpg',2),
('bakes','Cake slice',190,'A slice of café cake.','Wheat flour, eggs, milk, sugar','No heat','Varies','/assets/pastry.jpg',3),
('cold','Iced Tea',120,'Chilled tea over ice.','Tea leaves, water, ice','No heat','Amber','/assets/tea.jpg',6),
('meals','Spicy Basket Burger',450,'A burger with a hot pepper sauce.','Beef, bun, cheese, lettuce, chili sauce','Hot','Golden brown','/assets/burger.jpg',4)
ON CONFLICT (category_id,name) DO UPDATE SET
 price=COALESCE(menu_items.price,EXCLUDED.price),
 description=COALESCE(menu_items.description,EXCLUDED.description),
 ingredients=COALESCE(menu_items.ingredients,EXCLUDED.ingredients),
 spice_level=COALESCE(menu_items.spice_level,EXCLUDED.spice_level),
 color=COALESCE(menu_items.color,EXCLUDED.color),
 image=COALESCE(menu_items.image,EXCLUDED.image);

INSERT INTO menu_items (category_id,name,price,description,ingredients,spice_level,color,image,sort_order) VALUES
('meals','Tomato Pasta',390,'Pasta with tomato sauce and herbs.','Pasta, tomato, garlic, basil','Mild','Red','/assets/pasta.jpg',5),
('meals','Grilled Sandwich',320,'Toasted sandwich with melted cheese.','Bread, cheese, tomato, lettuce','Mild','Golden brown','/assets/sandwich.jpg',6),
('meals','Breakfast Plate',350,'Eggs and toast for a filling breakfast.','Eggs, bread, tomato, avocado','Mild','Golden and green','/assets/breakfast.jpg',7)
ON CONFLICT (category_id,name) DO NOTHING;
