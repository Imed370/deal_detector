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


CREATE TABLE items
(
	id serial PRIMARY KEY,
	name text NOT NULL,
	brand_id int, 
	category_id int NOT NULL,
	FOREIGN KEY(category_id) REFERENCES categories(id),
	FOREIGN KEY(brand_id) REFERENCES brands(id)
);

CREATE TYPE i_condition AS ENUM('new', 'used', 'broken');
CREATE TABLE item_data
(
	item_id int NOT NULL,
	avg_price int NOT NULL,
	median_price int NOT NULL,
	p25_price int NOT NULL,
	p75_price int NOT NULL,
	sample_size int NOT NULL,
	item_condition i_condition NOT NULL,
	FOREIGN KEY(item_id) REFERENCES items(id),
	PRIMARY KEY(item_id, item_condition)
);

CREATE TYPE p_status AS ENUM ('pending', 'parsed', 'failed');
CREATE TYPE o_status AS ENUM ('active', 'sold', 'ended');

CREATE TABLE offers
(
	ebay_id text PRIMARY KEY,
	item_id int,
	parsing_status p_status NOT NULL,
	offer_status o_status NOT NULL,
	item_condition i_condition NOT NULL,
	title text NOT NULL,
	description text,
	price int NOT NULL,
	shipping_cost int NOT NULL,
	item_url text NOT NULL,
	last_seen timestamp DEFAULT NOW(),
	FOREIGN KEY(item_id) REFERENCES items(id)
);

CREATE TABLE search_profiles
(
	id serial PRIMARY KEY,
	name text NOT NULL,
	category_id int NOT NULL,
	FOREIGN KEY(category_id) REFERENCES categories(id)
);

CREATE TABLE search_terms
(
	id serial PRIMARY KEY,
	term text NOT NULL,
	search_profile_id int NOT NULL,
	FOREIGN KEY(search_profile_id) REFERENCES search_profiles(id)
);

CREATE TABLE detected_deals
(
	offer_id text PRIMARY KEY,
	item_id int NOT NULL,
	bought boolean NOT NULL,
	avg_price int NOT NULL,
	median_price int NOT NULL,
	p25_price int NOT NULL,
	p75_price int NOT NULL,
	sample_size int NOT NULL,
	detected_at timestamp NOT NULL,
	FOREIGN KEY(item_id) REFERENCES items(id),
	FOREIGN KEY(offer_id) REFERENCES offers(ebay_id)
);
