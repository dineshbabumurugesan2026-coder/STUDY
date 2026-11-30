-- Starting catalogue, matching the storefront. Prices in paise. Change them from the admin page.
INSERT INTO pricing_slab (min_pieces, discount_bp, label) VALUES
  (0, 0, 'retail'), (10, 1500, '15% off'), (50, 2500, '25% off'), (200, 2500, 'per kg');

INSERT INTO product (slug, name, name_ta, category, art, top_style, tone, flag, description, popularity) VALUES
 ('nk','Nachiyar Kovil Kuthuvilakku','நாச்சியார்கோவில் குத்துவிளக்கு','kuthu','kuthu','plain',NULL,'Most ordered','The five-faced lamp with a lotus-bud top. Every part unscrews for cleaning.',1),
 ('an','Annam Kuthuvilakku','அன்னம் குத்துவிளக்கு','bird','kuthu','annam',NULL,NULL,'A swan sits on top. The usual choice for a housewarming.',2),
 ('ag','Agal Vilakku, set of 6','அகல் விளக்கு','agal','agal',NULL,NULL,'Karthigai','Small brass agal for Karthigai Deepam and Deepavali. Six to a set.',3),
 ('km','Kamatchi Vilakku','காமாட்சி விளக்கு','kuthu','kuthu','kamatchi',NULL,NULL,'Kamatchi Amman inside an arch. Small enough for a daily pooja shelf.',4),
 ('pr','Annam Vilakku, wedding pair','திருமண ஜோடி விளக்கு','bird','kuthu','annam',NULL,'Pair','A matched pair for the wedding seer, packed together in one box.',5),
 ('my','Mayil Kuthuvilakku','மயில் குத்துவிளக்கு','bird','kuthu','mayil',NULL,'New','A peacock with its tail open. Feathers are chased by hand after casting.',6),
 ('kn','Kerala Nilavilakku','கேரள நிலவிளக்கு','tall','kerala',NULL,NULL,NULL,'A tall lamp with a wide seven-wick bowl. Used to open functions and in temples.',7),
 ('th','Thooku Vilakku','தூக்கு விளக்கு','tall','thooku',NULL,NULL,NULL,'Hangs from a chain, with five wicks and small bells below.',8),
 ('ak','Kuthuvilakku, antique finish','பழமை நிற குத்துவிளக்கு','kuthu','kuthu','plain','antique',NULL,'The Nachiyar Kovil design left dark. Fingerprints do not show.',9),
 ('tl','Pooja Thattu set','பூஜை தட்டு','pooja','thali',NULL,NULL,NULL,'Plate with agal, kumkum cup and a small stand. Ready to give.',10),
 ('bl','Pooja Mani','பூஜை மணி','pooja','bell',NULL,NULL,NULL,'Hand bell with a long, clear ring.',11),
 ('ks','Kalasam','கலசம்','pooja','kalasam',NULL,NULL,NULL,'For Varalakshmi pooja, homam and housewarming.',12);

INSERT INTO product_size (product_id, height_in, weight_g, price_paise, stock)
SELECT p.id, v.h, v.g, v.price * 100, v.stock
FROM (VALUES
 ('nk',12,780,1450,40),('nk',15,1250,2290,30),('nk',18,1900,3490,20),('nk',24,3400,6290,8),
 ('an',10,620,1190,40),('an',14,1080,1990,30),('an',18,2000,3690,15),
 ('ag',2,180,399,300),('ag',3,300,649,200),('ag',4,480,990,120),
 ('km',6,280,690,60),('km',9,520,1190,40),('km',12,900,1890,25),
 ('pr',12,1500,2990,20),('pr',18,4000,7190,8),
 ('my',12,900,1790,25),('my',16,1600,2990,15),('my',20,2650,4890,6),
 ('kn',18,1700,3190,15),('kn',24,2900,5490,8),('kn',36,5800,10990,3),
 ('th',18,900,1890,20),('th',24,1400,2790,12),('th',36,2500,4990,5),
 ('ak',12,780,1590,20),('ak',18,1900,3790,10),
 ('tl',8,600,1190,40),('tl',10,850,1690,30),('tl',12,1200,2390,20),
 ('bl',6,260,590,60),('bl',8,420,890,40),
 ('ks',6,380,790,40),('ks',8,640,1290,30),('ks',10,1000,1990,20)
) AS v(slug,h,g,price,stock)
JOIN product p ON p.slug = v.slug;
