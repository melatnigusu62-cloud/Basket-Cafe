INSERT INTO categories (id, title, label, description, image, image_alt, sort_order) VALUES
('coffee', 'Café classics', 'Coffee', 'From bold espresso to creamy, comforting cups.', '/assets/coffee.jpg', 'Coffee with latte art', 1),
('cold', 'Chilled favorites', 'Cold drinks', 'Refreshing coffee moments served over ice.', '/assets/latte.jpg', 'Iced coffee', 2),
('bakes', 'Sweet bites', 'Bakes', 'Pastries to pair with your cup.', '/assets/pastry.jpg', 'Golden pastries', 3)
ON CONFLICT (id) DO NOTHING;

INSERT INTO menu_items (category_id, name, sort_order) VALUES
('coffee', 'Espresso', 1), ('coffee', 'Cappuccino', 2),
('coffee', 'Caffè latte', 3), ('coffee', 'Macchiato', 4),
('cold', 'Iced latte', 1), ('cold', 'Iced coffee', 2), ('cold', 'Cold brew', 3),
('bakes', 'Croissant', 1), ('bakes', 'Chocolate pastry', 2), ('bakes', 'Cake slice', 3)
ON CONFLICT (category_id, name) DO NOTHING;
