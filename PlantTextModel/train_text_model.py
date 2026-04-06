import pandas as pd
import joblib
import re
import string

from sklearn.model_selection import train_test_split
from sklearn.pipeline import Pipeline
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import accuracy_score, classification_report
from utils import clean_text



# -------------------------
# CLEANING FUNCTION
# -------------------------
def clean_text(text: str) -> str:
    text = str(text).lower()

    # remove urls
    text = re.sub(r"http\S+|www\S+", "", text)

    # remove digits
    text = re.sub(r"\d+", "", text)

    # remove punctuation
    text = text.translate(str.maketrans("", "", string.punctuation))

    # remove extra spaces
    text = re.sub(r"\s+", " ", text).strip()

    return text


# -------------------------
# TRAINING
# -------------------------
def main():
    print("✅ Loading dataset.csv ...")
    df = pd.read_csv("dataset.csv")

    if "text" not in df.columns or "label" not in df.columns:
        raise Exception("❌ dataset.csv must have columns: text, label")

    df = df.dropna(subset=["text", "label"])

    X = df["text"].astype(str)
    y = df["label"].astype(str)

    print("✅ Total rows:", len(df))
    print("✅ Total classes:", y.nunique())

    # split
    X_train, X_test, y_train, y_test = train_test_split(
        X, y,
        test_size=0.2,
        random_state=42,
        stratify=y
    )

    # ✅ IMPROVED PIPELINE (more accurate)
    pipeline = Pipeline([
        ("tfidf", TfidfVectorizer(
            preprocessor=clean_text,
            ngram_range=(1, 2),       # unigram + bigram
            max_features=20000,
            min_df=2,
            sublinear_tf=True
        )),
        ("model", LogisticRegression(
            max_iter=3000,
            class_weight="balanced"   # helps when dataset is unbalanced
        ))
    ])

    print("\n✅ Training started...")
    pipeline.fit(X_train, y_train)

    # evaluation
    y_pred = pipeline.predict(X_test)
    acc = accuracy_score(y_test, y_pred)

    print("\n✅ Training Completed!")
    print("✅ Accuracy:", round(acc * 100, 2), "%")

    print("\n✅ Classification Report:\n")
    print(classification_report(y_test, y_pred))

    # save model
    joblib.dump(pipeline, "plant_pipeline.pkl")
    print("\n✅ Saved: plant_pipeline.pkl")


if __name__ == "__main__":
    main()
