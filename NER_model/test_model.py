import spacy

nlp = spacy.load("deal_detector_ner_model")

doc = nlp("ASUS ZenBook UX425EA i7 11th Gen WIN 11 | 256 GB 16 GB")
for ent in doc.ents:
    print(ent.text, ent.label_)
