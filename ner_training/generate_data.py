import random

brands = ["Lenovo","Dell","HP","ASUS","Acer","MSI","Apple","Samsung","Microsoft","Fujitsu","Medion"]

models = {
    "Lenovo":["ThinkPad T14 Gen 2","ThinkPad X13 Gen 1","ThinkPad T480","IdeaPad 5","Yoga 7i"],
    "Dell":["XPS 13 9310","XPS 15 9500","Latitude 7420","Precision 5550","Inspiron 15 5510"],
    "HP":["EliteBook 840 G7","EliteBook 850 G8","ProBook 450 G8","Spectre x360 14"],
    "ASUS":["ROG Zephyrus G14","ZenBook 14 UX425EA","TUF Gaming F15"],
    "Acer":["Swift 3","Aspire 5","Nitro 5","Predator Helios 300"],
    "MSI":["Prestige 14","Modern 15","Stealth 15M"],
    "Apple":["MacBook Air","MacBook Pro 13","MacBook Pro 14"],
    "Samsung":["Galaxy Book Pro","Galaxy Book2 Pro"],
    "Microsoft":["Surface Laptop 4","Surface Laptop 5","Surface Pro 8"],
    "Fujitsu":["Lifebook E558", "Lifebook U7512","Lifebook A3510"],
    "Medion":["Akoya S6212T", "Avantum 15 E1", "E15223", "AKOYA E16423"]
}

processors = [
    "Intel Core i5-1135G7",
    "Intel Core i7-1165G7",
    "Intel Core i7-1185G7",
    "Intel Core i7-10750H",
    "Intel Core i7-1270P",
    "Ryzen 5 5500U",
    "Ryzen 7 4700U",
    "Ryzen 7 5850U",
    "Ryzen 7 7730U",
    "Ryzen 9 5900HX"
]

cpu_short = {
    "Intel Core i5-1135G7":"i5-1135G7",
    "Intel Core i7-1165G7":"i7-1165G7",
    "Intel Core i7-1185G7":"i7-1185G7",
    "Intel Core i7-10750H":"i7-10750H",
    "Intel Core i7-1270P":"i7-1270P",
    "Ryzen 5 5500U":"R5 5500U",
    "Ryzen 7 4700U":"R7 4700U",
    "Ryzen 7 5850U":"R7 5850U",
    "Ryzen 7 7730U":"R7 7730U",
    "Ryzen 9 5900HX":"R9 5900HX"
}

ram_options=["8GB RAM","16GB RAM","32GB RAM"]
storage_options=["256GB SSD","512GB SSD","1TB SSD"]

patterns=[
    ["brand","model","cpu","ram","storage"],
    ["brand","model","ram","storage","cpu"],
    ["model","brand","cpu","ram","storage"],
    ["brand","model","cpu"],
    ["model","cpu","ram","brand"],
    ["brand","model","cpu_short","ram","storage"]
]

def generate_title():
    brand=random.choice(brands)
    model=random.choice(models[brand])
    cpu=random.choice(processors)
    ram=random.choice(ram_options)
    storage=random.choice(storage_options)

    pattern=random.choice(patterns)

    tokens=[]
    entity_positions=[]

    current_pos=0

    for part in pattern:
        if part=="brand":
            text=brand
            label="BRAND"
        elif part=="model":
            text=model
            label="MODEL"
        elif part=="cpu":
            text=cpu
            label="PROCESSOR"
        elif part=="cpu_short":
            text=cpu_short[cpu]
            label="PROCESSOR"
        elif part=="ram":
            text=ram
            label="RAM"
        elif part=="storage":
            text=storage
            label="STORAGE"

        if tokens:
            current_pos+=1

        start=current_pos
        end=start+len(text)

        tokens.append(text)

        if label:
            entity_positions.append((start,end,label))

        current_pos=end

    title=" ".join(tokens)

    return (title,{"entities":entity_positions})

with open("training_data.py","w") as f:
    f.write("training_data = [\n")

    for _ in range(10000):
        example = generate_title()
        f.write("    " + repr(example) + ",\n")

    f.write("]\n")


