#get all offers with status pending and parse their titles then insert new found items into the db,
# insert item id for offers that match an item, and set all to parsed
# check wether an item is worth to add to the items list (ner and seperate module? user must accept new items?)
# check wether item exists with id and condition (composite primary key),
# if not check if item with same name exists and get its id to insert the new item with same id

def parsing_titles():
    print("parsing titles")