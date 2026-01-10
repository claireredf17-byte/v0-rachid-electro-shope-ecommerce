-- Insert categories
INSERT INTO categories (name, slug, description, image_url) VALUES
('Smartphones', 'smartphones', 'Les derniers smartphones et accessoires', '/placeholder.svg?height=300&width=400'),
('Ordinateurs', 'ordinateurs', 'Ordinateurs portables et de bureau', '/placeholder.svg?height=300&width=400'),
('Tablettes', 'tablettes', 'Tablettes tactiles et accessoires', '/placeholder.svg?height=300&width=400'),
('Accessoires', 'accessoires', 'Chargeurs, écouteurs et plus', '/placeholder.svg?height=300&width=400'),
('Audio', 'audio', 'Écouteurs et enceintes', '/placeholder.svg?height=300&width=400'),
('Gaming', 'gaming', 'Consoles et accessoires gaming', '/placeholder.svg?height=300&width=400');

-- Insert sample products
INSERT INTO products (name, slug, description, price, original_price, discount_percentage, category_id, stock, rating, reviews_count, image_url, images, featured, is_new) VALUES
-- Smartphones
('iPhone 15 Pro Max', 'iphone-15-pro-max', 'Le dernier iPhone avec puce A17 Pro et caméra améliorée', 1299.99, 1499.99, 13, 1, 25, 4.8, 342, '/placeholder.svg?height=400&width=400', ARRAY['/placeholder.svg?height=400&width=400', '/placeholder.svg?height=400&width=400', '/placeholder.svg?height=400&width=400'], TRUE, TRUE),
('Samsung Galaxy S24 Ultra', 'samsung-galaxy-s24-ultra', 'Écran AMOLED 6.8", Snapdragon 8 Gen 3, S Pen intégré', 1199.99, 1399.99, 14, 1, 30, 4.7, 256, '/placeholder.svg?height=400&width=400', ARRAY['/placeholder.svg?height=400&width=400', '/placeholder.svg?height=400&width=400', '/placeholder.svg?height=400&width=400'], TRUE, TRUE),
('Google Pixel 8 Pro', 'google-pixel-8-pro', 'Photographie IA, Tensor G3, Android pur', 899.99, 1099.99, 18, 1, 20, 4.6, 189, '/placeholder.svg?height=400&width=400', ARRAY['/placeholder.svg?height=400&width=400', '/placeholder.svg?height=400&width=400'], TRUE, TRUE),
('OnePlus 12', 'oneplus-12', 'Charge rapide 100W, Écran 120Hz, Design premium', 749.99, 849.99, 12, 1, 15, 4.5, 145, '/placeholder.svg?height=400&width=400', ARRAY['/placeholder.svg?height=400&width=400'], FALSE, TRUE),

-- Ordinateurs
('MacBook Pro 16" M3', 'macbook-pro-16-m3', 'Puce M3 Pro, 18GB RAM, 512GB SSD, Écran Liquid Retina XDR', 2499.99, 2799.99, 11, 2, 12, 4.9, 428, '/placeholder.svg?height=400&width=400', ARRAY['/placeholder.svg?height=400&width=400', '/placeholder.svg?height=400&width=400', '/placeholder.svg?height=400&width=400'], TRUE, TRUE),
('Dell XPS 15', 'dell-xps-15', 'Intel i7-13700H, 16GB RAM, RTX 4050, Écran OLED 4K', 1799.99, 2099.99, 14, 2, 18, 4.6, 312, '/placeholder.svg?height=400&width=400', ARRAY['/placeholder.svg?height=400&width=400'], TRUE, FALSE),
('ASUS ROG Zephyrus G14', 'asus-rog-zephyrus-g14', 'Ryzen 9, RTX 4060, Gaming portable ultra-fin', 1599.99, 1899.99, 16, 2, 10, 4.7, 267, '/placeholder.svg?height=400&width=400', ARRAY['/placeholder.svg?height=400&width=400'], TRUE, TRUE),
('Lenovo ThinkPad X1 Carbon', 'lenovo-thinkpad-x1-carbon', 'Business ultrabook, i7-1365U, 16GB RAM, 14" WUXGA', 1399.99, 1699.99, 18, 2, 22, 4.5, 198, '/placeholder.svg?height=400&width=400', ARRAY['/placeholder.svg?height=400&width=400'], FALSE, FALSE),

-- Tablettes
('iPad Pro 12.9" M2', 'ipad-pro-12-9-m2', 'Puce M2, 128GB, Écran Liquid Retina XDR, 5G', 1099.99, 1299.99, 15, 3, 28, 4.8, 523, '/placeholder.svg?height=400&width=400', ARRAY['/placeholder.svg?height=400&width=400', '/placeholder.svg?height=400&width=400'], TRUE, FALSE),
('Samsung Galaxy Tab S9+', 'samsung-galaxy-tab-s9-plus', 'Écran AMOLED 12.4", S Pen inclus, 256GB', 899.99, 1099.99, 18, 3, 35, 4.6, 287, '/placeholder.svg?height=400&width=400', ARRAY['/placeholder.svg?height=400&width=400'], TRUE, TRUE),
('iPad Air 10.9"', 'ipad-air-10-9', 'Puce M1, 64GB, Touch ID, Design moderne', 599.99, 699.99, 14, 3, 42, 4.7, 612, '/placeholder.svg?height=400&width=400', ARRAY['/placeholder.svg?height=400&width=400'], FALSE, FALSE),

-- Accessoires
('AirPods Pro 2', 'airpods-pro-2', 'Réduction de bruit active, Audio spatial, USB-C', 249.99, 279.99, 11, 4, 65, 4.8, 892, '/placeholder.svg?height=400&width=400', ARRAY['/placeholder.svg?height=400&width=400'], TRUE, TRUE),
('Anker PowerBank 20000mAh', 'anker-powerbank-20000', 'Charge rapide 65W, 2x USB-C, 1x USB-A', 79.99, 99.99, 20, 4, 120, 4.7, 1245, '/placeholder.svg?height=400&width=400', ARRAY['/placeholder.svg?height=400&width=400'], FALSE, FALSE),
('Logitech MX Master 3S', 'logitech-mx-master-3s', 'Souris sans fil professionnelle, Bluetooth, 8K DPI', 99.99, 119.99, 17, 4, 88, 4.9, 743, '/placeholder.svg?height=400&width=400', ARRAY['/placeholder.svg?height=400&width=400'], TRUE, FALSE),
('Apple Watch Series 9', 'apple-watch-series-9', 'GPS, 45mm, Capteur santé avancé, Always-On', 429.99, 499.99, 14, 4, 45, 4.8, 456, '/placeholder.svg?height=400&width=400', ARRAY['/placeholder.svg?height=400&width=400'], TRUE, TRUE),

-- Audio
('Sony WH-1000XM5', 'sony-wh-1000xm5', 'Casque sans fil, Réduction de bruit premium, 30h autonomie', 379.99, 449.99, 16, 5, 52, 4.9, 1876, '/placeholder.svg?height=400&width=400', ARRAY['/placeholder.svg?height=400&width=400'], TRUE, FALSE),
('Bose QuietComfort 45', 'bose-quietcomfort-45', 'Confort exceptionnel, Réduction de bruit Bose, 24h', 329.99, 379.99, 13, 5, 38, 4.7, 945, '/placeholder.svg?height=400&width=400', ARRAY['/placeholder.svg?height=400&width=400'], FALSE, FALSE),
('JBL Flip 6', 'jbl-flip-6', 'Enceinte Bluetooth portable, Étanche IP67, Bass puissant', 129.99, 149.99, 13, 5, 95, 4.6, 678, '/placeholder.svg?height=400&width=400', ARRAY['/placeholder.svg?height=400&width=400'], FALSE, FALSE),

-- Gaming
('PlayStation 5', 'playstation-5', 'Console next-gen, SSD 825GB, Ray tracing, 4K 120fps', 499.99, 549.99, 9, 6, 18, 4.8, 2341, '/placeholder.svg?height=400&width=400', ARRAY['/placeholder.svg?height=400&width=400', '/placeholder.svg?height=400&width=400'], TRUE, FALSE),
('Xbox Series X', 'xbox-series-x', '1TB SSD, 4K gaming, Game Pass compatible', 479.99, 529.99, 9, 6, 22, 4.7, 1876, '/placeholder.svg?height=400&width=400', ARRAY['/placeholder.svg?height=400&width=400'], TRUE, FALSE),
('Nintendo Switch OLED', 'nintendo-switch-oled', 'Écran OLED 7", Portable et salon, 64GB', 349.99, 379.99, 8, 6, 35, 4.9, 3245, '/placeholder.svg?height=400&width=400', ARRAY['/placeholder.svg?height=400&width=400'], TRUE, TRUE),
('Razer BlackWidow V4 Pro', 'razer-blackwidow-v4-pro', 'Clavier mécanique RGB gaming, Switches Green', 229.99, 269.99, 15, 6, 44, 4.6, 534, '/placeholder.svg?height=400&width=400', ARRAY['/placeholder.svg?height=400&width=400'], FALSE, TRUE);
