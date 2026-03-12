import random
import spacy
from spacy.training import Example

from training_data import training_data

nlp = spacy.load("deal_detector_ner_model")

optimizer = nlp.initialize()

for i in range(20):
    random.shuffle(training_data)
    losses = {}
    
    batch_size = 32
    for j in range(0, len(training_data), batch_size):
        batch = training_data[j:j+batch_size]
        examples = []
        for text, annotations in batch:
            doc = nlp.make_doc(text)
            examples.append(Example.from_dict(doc, annotations))
        nlp.update(examples, losses=losses, drop=0.2)
    
    print("epoch", i, "loss:", losses)

nlp.to_disk("deal_detector_ner_model")




