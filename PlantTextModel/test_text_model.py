import joblib
import re
import string
import ollama


# ✅ required while loading model (same function must exist)
def clean_text(text: str) -> str:
    text = str(text).lower()
    text = re.sub(r"http\S+|www\S+", "", text)
    text = re.sub(r"\d+", "", text)
    text = text.translate(str.maketrans("", "", string.punctuation))
    text = re.sub(r"\s+", " ", text).strip()
    return text


def ollama_response(disease_name, user_symptoms):
    prompt = f"""
You are an expert plant doctor.
Disease predicted: {disease_name}
User symptoms: {user_symptoms}

Reply in simple English.

Give:
1) What disease it is
2) Causes
3) Prevention
4) Treatment (organic + chemical)
5) Do's and Don'ts
"""

    # ✅ Connect to Ollama running in Docker
    client = ollama.Client(host="http://localhost:213")

    response = client.chat(
        model="llama3",
        messages=[{"role": "user", "content": prompt}]
    )
    return response["message"]["content"]


def main():
    print("✅ Loading ML pipeline...")
    pipeline = joblib.load("plant_pipeline.pkl")

    print("\n✅ Model loaded successfully!")
    print("Type: exit  (to stop)\n")

    while True:
        text = input("Enter symptoms text: ").strip()

        if text.lower() == "exit":
            print("✅ Exit done")
            break

        # ML prediction
        pred = pipeline.predict([text])[0]

        # confidence (LogisticRegression supports predict_proba)
        proba = pipeline.predict_proba([text])[0]
        conf = max(proba) * 100

        print("\n==============================")
        print(f"✅ Predicted Disease: {pred}")
        print(f"✅ Confidence: {conf:.2f}%")
        print("==============================\n")

        # Ollama Explanation
        print("🤖 Ollama generating explanation...\n")
        try:
            answer = ollama_response(pred, text)
            print("✅ Ollama Output:\n")
            print(answer)
        except Exception as e:
            print("❌ Ollama error:", e)

        print("\n--------------------------------\n")


if __name__ == "__main__":
    main()
