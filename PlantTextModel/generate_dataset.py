import pandas as pd
import random

random.seed(42)

diseases = {
    "Tomato___Early_blight": [
        "yellow spots with small brown patches",
        "brown concentric rings on leaf",
        "dry brown lesions on leaf",
        "leaf turning yellow with brown circles",
        "spots increasing rapidly on leaf",
        "dark brown spots spreading on leaf",
        "leaf has dry circular lesions",
        "blight spots with yellowing leaf"
    ],
    "Tomato___Late_blight": [
        "dark water soaked spots on leaf",
        "white mold growth under leaf",
        "leaf looks burnt with black patches",
        "dark green greasy spots on leaf",
        "large irregular brown blotches",
        "rotting smell and leaf damage",
        "leaf is turning black quickly",
        "late blight symptoms spreading fast"
    ],
    "Tomato___Powdery_mildew": [
        "white powder on leaf surface",
        "powder like coating on leaf",
        "white dusty layer on leaf",
        "leaf curling with powdery fungus",
        "fungus powder on top side of leaf",
        "powdery growth and leaf yellowing",
        "leaf looks dusty and weak",
        "white coating spreading on leaves"
    ],
    "Tomato___Mosaic_virus": [
        "yellow mosaic patterns on leaf",
        "mosaic like discoloration on leaves",
        "leaf distorted with mottled appearance",
        "yellow green patches on leaf",
        "virus infection showing mosaic symptoms",
        "leaf curling with mosaic patterns",
        "mottled yellow spots on leaves",
        "leaf looks twisted and discolored"
    ],
    "Tomato___Septoria_leaf_spot": [
        "black spots with yellow halo on leaf",
        "small circular black spots appear on leaf",
        "many tiny dark lesions on leaf",
        "leaf has spots and turns yellow",
        "septoria disease symptoms on leaf",
        "dark spots increasing with yellowing",
        "tiny brown-black spots on lower leaves",
        "yellow leaves with dark dot lesions"
    ],
    "Tomato___Leaf_blight": [
        "leaf edges turning brown and dry",
        "leaf margin burnt and dry",
        "leaf drying from edges inward",
        "brown leaf tips and drying symptoms",
        "leaf blight spreading fast",
        "leaf edges burnt like fire",
        "dry leaf patches from outside inward",
        "brown dry leaf margin symptoms"
    ],
    "Healthy": [
        "plant looks healthy and leaves are green",
        "no spots on leaves plant is normal",
        "leaf color is green and fresh",
        "no disease symptoms found on plant",
        "plant leaves are clean and bright",
        "fresh leaf and normal growth",
        "no fungus no spots healthy leaf",
        "good growth green leaves healthy plant"
    ]
}

prefix = [
    "my tomato plant",
    "tomato leaf",
    "leaf",
    "plant",
    "crop leaf",
    "in my farm",
    "in my garden",
    "my plant leaf"
]

suffix = [
    "please help",
    "what disease is this",
    "need solution",
    "suggest treatment",
    "how to cure",
    "how to prevent",
    "what should i do",
    "tell remedy"
]

extra_words = [
    "in rainy season",
    "after watering",
    "after sunlight",
    "during winter",
    "during summer",
    "after humidity",
    "near soil line",
    "on lower leaves",
    "on upper leaves"
]


def make_sentence(symptom):
    p = random.choice(prefix)
    s = random.choice(suffix)
    e = random.choice(extra_words)

    templates = [
        f"{p} has {symptom}, {s}",
        f"{p} showing {symptom} {e}, {s}",
        f"I noticed {symptom} on {p}, {s}",
        f"{symptom} seen on {p} {e}, {s}",
        f"{p} affected by {symptom}, {s}"
    ]
    return random.choice(templates)


def main():
    rows = []

    # how many rows per class
    samples_per_class = 200  # 200 * 7 classes = 1400 rows approx

    for label, symptoms_list in diseases.items():
        for _ in range(samples_per_class):
            symptom = random.choice(symptoms_list)
            text = make_sentence(symptom)
            rows.append([text, label])

    random.shuffle(rows)

    df = pd.DataFrame(rows, columns=["text", "label"])
    df.to_csv("dataset.csv", index=False)

    print("✅ Large dataset generated!")
    print("✅ Total rows:", len(df))
    print("✅ Saved as dataset.csv")


if __name__ == "__main__":
    main()
