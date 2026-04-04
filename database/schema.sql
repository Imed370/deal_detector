CREATE TABLE users
(
	username text PRIMARY KEY,
	password_hash text NOT NULL
);

CREATE TABLE categories
(
	id int PRIMARY KEY,
	name text NOT NULL UNIQUE
);

CREATE TABLE items
(
	id serial PRIMARY KEY,
	name text NOT NULL UNIQUE,
	brand text,
	category_id int NOT NULL,
	FOREIGN KEY(category_id) REFERENCES categories(id)
);

CREATE TYPE i_condition AS ENUM('new', 'used', 'broken');
CREATE TABLE item_conditions
(
	id serial PRIMARY KEY,
	item_name text NOT NULL,
	item_condition i_condition NOT NULL,
	UNIQUE (item_name, item_condition),
	FOREIGN KEY(item_name) REFERENCES items(name) ON DELETE CASCADE
);

CREATE TABLE item_data
(
	item_condition_id int PRIMARY KEY,
	avg_price int,
	median_price int,
	p25_price int,
	p75_price int,
	sample_size int,
	FOREIGN KEY(item_condition_id) REFERENCES item_conditions(id) ON DELETE CASCADE
);

CREATE TABLE search_profiles
(
	id serial PRIMARY KEY,
	name text NOT NULL UNIQUE,
	category_id int NOT NULL,
	condition_ids text NOT NULL,
	FOREIGN KEY(category_id) REFERENCES categories(id) ON DELETE CASCADE
);

CREATE TYPE o_status AS ENUM ('pending', 'not viable', 'price checked', 'old', 'ended', 'sold');
CREATE TABLE offers
(
	ebay_id text PRIMARY KEY,
	item_condition_id int,
	offer_status o_status NOT NULL,
	title text NOT NULL,
	description text,
	price int NOT NULL,
	shipping_cost int NOT NULL,
	item_url text NOT NULL,
	image_url text,
	search_profile_id int,
	favorite boolean NOT NULL DEFAULT FALSE,
	not_interested boolean NOT NULL DEFAULT FALSE,
	created_at timestamp DEFAULT NOW(),
	FOREIGN KEY(item_condition_id) REFERENCES item_conditions(id) ON DELETE SET NULL,
	FOREIGN KEY(search_profile_id) REFERENCES search_profiles(id) ON DELETE SET NULL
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
	search_profile_id int,
	detected_at timestamp NOT NULL,
	FOREIGN KEY(search_profile_id) REFERENCES search_profiles(id) ON DELETE SET NULL,
	FOREIGN KEY(offer_id) REFERENCES offers(ebay_id) ON DELETE CASCADE
);

CREATE FUNCTION limit_search_profiles()
RETURNS TRIGGER AS $$
BEGIN
    IF (SELECT COUNT(*) FROM search_profiles) >= 4 THEN
        RAISE EXCEPTION 'There can only be 4 search profiles';
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER limit_search_profiles_trigger
BEFORE INSERT ON search_profiles
FOR EACH ROW EXECUTE FUNCTION limit_search_profiles();

INSERT INTO categories (id, name)
VALUES (175672, 'Laptops');

insert into search_profiles (name, category_id, condition_ids)
values ('Laptops defekt',175672,'{3000|7000}');

insert into search_terms (term, search_profile_id)
values ('laptop defekt',1);
insert into search_terms (term, search_profile_id)
values ('dell defekt',1);
insert into search_terms (term, search_profile_id)
values ('notebook defekt',1);
insert into search_terms (term, search_profile_id)
values ('hp defekt',1);
insert into search_terms (term, search_profile_id)
values ('lenovo defekt',1);