import spacy

nlp = spacy.load("deal_detector_ner_model")

doc = nlp("Lenovo ThinkPad T490s Notebook 14 Zoll i7 8.Gen 16GB 500GB SSD FHD Win11P Laptop")
for ent in doc.ents:
    print(ent.text, ent.label_)
