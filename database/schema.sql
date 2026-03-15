CREATE TABLE categories
(
	id serial PRIMARY KEY,
	name text NOT NULL UNIQUE
);

CREATE TABLE brands
(
	id serial PRIMARY KEY,
	name text NOT NULL UNIQUE
);

CREATE TYPE i_condition AS ENUM('new', 'used', 'broken');
CREATE TABLE items
(
	id serial NOT NULL,
	item_condition i_condition NOT NULL,
	name text NOT NULL,
	brand_id int, 
	category_id int NOT NULL,
	PRIMARY KEY(id, item_condition),
	FOREIGN KEY(category_id) REFERENCES categories(id),
	FOREIGN KEY(brand_id) REFERENCES brands(id)
);

CREATE TABLE item_data
(
	item_id int NOT NULL,
	item_condition i_condition NOT NULL,
	avg_price int NOT NULL,
	median_price int NOT NULL,
	p25_price int NOT NULL,
	p75_price int NOT NULL,
	sample_size int NOT NULL,
	PRIMARY KEY(item_id, item_condition),
	FOREIGN KEY(item_id, item_condition) REFERENCES items(id, item_condition) ON DELETE CASCADE
);

CREATE TYPE o_status AS ENUM ('pending','parsed','viable', 'not viable', 'price checked', 'ended', 'sold');
CREATE TABLE offers
(
	ebay_id text PRIMARY KEY,
	item_id int,
	offer_status o_status NOT NULL,
	item_condition i_condition NOT NULL,
	title text NOT NULL,
	description text,
	price int NOT NULL,
	shipping_cost int NOT NULL,
	item_url text NOT NULL,
	last_seen timestamp DEFAULT NOW(),
	FOREIGN KEY(item_id, item_condition) REFERENCES items(id, item_condition)
);

CREATE TABLE search_profiles
(
	id serial PRIMARY KEY,
	name text NOT NULL,
	category_id int NOT NULL,
	FOREIGN KEY(category_id) REFERENCES categories(id) ON DELETE CASCADE
);

CREATE TABLE search_terms
(
	id serial PRIMARY KEY,
	term text NOT NULL,
	search_profile_id int NOT NULL,
	FOREIGN KEY(search_profile_id) REFERENCES search_profiles(id) ON DELETE CASCADE,
	CONSTRAINT unique_term_per_profile UNIQUE (term, search_profile_id)
);

CREATE TABLE detected_deals
(
	offer_id text PRIMARY KEY,
	bought boolean NOT NULL,
	avg_price int NOT NULL,
	median_price int NOT NULL,
	p25_price int NOT NULL,
	p75_price int NOT NULL,
	sample_size int NOT NULL,
	detected_at timestamp NOT NULL,
	FOREIGN KEY(offer_id) REFERENCES offers(ebay_id) ON DELETE CASCADE
);
