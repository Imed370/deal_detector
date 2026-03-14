import random
import spacy
from spacy.training import Example

from training_data import training_data
from real_data import real_data

mixed_data = training_data + (real_data * 5)

nlp = spacy.load("deal_detector_ner_model")
#nlp = spacy.blank("en")

# ner = nlp.add_pipe("ner")
# ner.add_label("BRAND")
# ner.add_label("MODEL")
# ner.add_label("PROCESSOR")
# ner.add_label("RAM")
# ner.add_label("STORAGE")
# ner.add_label("SCREEN_SIZE")
# ner.add_label("OS")

# optimizer = nlp.initialize()

for i in range(20):
    random.shuffle(mixed_data)
    losses = {}
    
    batch_size = 32
    for j in range(0, len(mixed_data), batch_size):
        batch = mixed_data[j:j+batch_size]
        examples = []
        for text, annotations in batch:
            doc = nlp.make_doc(text)
            examples.append(Example.from_dict(doc, annotations))
        nlp.update(examples, losses=losses, drop=0.2)
    
    print("epoch", i, "loss:", losses)

nlp.to_disk("deal_detector_ner_model")




