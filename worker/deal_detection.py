# get all offers that have an item id (item stats), and status parsed,active and not have not been checked(add db column for this? 
# or make status pending->parsed->active(checked)->ended), and check if its a good offer, if so insert into deals table and trigger notification
# before running, check time and quit if between 2 and 6AM

def deal_detection():
    print("deal detection")