import joblib
import ollama
from datetime import datetime
from utils import clean_text


OLLAMA_HOST = "http://localhost:213"   # change if your port different
OLLAMA_MODEL = "llama3"                # or "phi3" for small model


def get_ollama_client():
    return ollama.Client(host=OLLAMA_HOST)


def ask_ollama(prompt: str) -> str:
    client = get_ollama_client()
    res = client.chat(
        model=OLLAMA_MODEL,
        messages=[{"role": "user", "content": prompt}]
    )
    return res["message"]["content"]


def get_top_predictions(pipeline, text, k=3):
    probs = pipeline.predict_proba([text])[0]
    labels = pipeline.classes_

    pairs = list(zip(labels, probs))
    pairs.sort(key=lambda x: x[1], reverse=True)
    return pairs[:k]


# ✅ ADDED (NO PROMPT CHANGE)
def is_uncertain_case(top3, min_prob=0.35, diff_threshold=0.05):
    top_prob = top3[0][1]
    diff_1_2 = abs(top3[0][1] - top3[1][1])
    diff_2_3 = abs(top3[1][1] - top3[2][1])

    if top_prob < min_prob:
        return True

    if diff_1_2 < diff_threshold and diff_2_3 < diff_threshold:
        return True

    return False


def agent_followup_questions(symptoms_text, top3):
    prompt = f"""
You are an expert plant doctor AI agent.
User symptoms: {symptoms_text}

Top predicted diseases:
1) {top3[0][0]}
2) {top3[1][0]}
3) {top3[2][0]}

Ask 3 short YES/NO questions to confirm correct disease.
Only give questions in numbered list.
"""
    return ask_ollama(prompt)


def agent_final_remedy(symptoms_text, final_disease):
    prompt = f"""
You are an expert plant doctor.

Symptoms: {symptoms_text}
Final disease: {final_disease}

Write answer in simple English.

Give:
1) Disease explanation
2) Main cause
3) How to prevent
4) Organic treatment
5) Chemical treatment (only if needed)
6) Dosage + frequency
7) Safety tips
"""
    return ask_ollama(prompt)


def save_report(symptoms, disease, confidence, remedy_text):
    report = f"""
===========================
PLANT DISEASE REPORT
===========================
Date/Time: {datetime.now()}

Symptoms:
{symptoms}

Predicted disease:
{disease}

Confidence:
{confidence:.2f}%

Solution:
{remedy_text}
"""
    with open("plant_report.txt", "w", encoding="utf-8") as f:
        f.write(report)


def main():
    print("✅ Loading ML model...")
    pipeline = joblib.load("plant_pipeline.pkl")
    print("✅ Loaded plant_pipeline.pkl")

    print("\n🤖 Agentic AI Plant Doctor Started")
    print("Type: exit (to stop)\n")

    while True:
        symptoms = input("🌿 Enter symptoms text: ").strip()

        if symptoms.lower() == "exit":
            print("✅ Bye!")
            break

        top3 = get_top_predictions(pipeline, symptoms, k=3)

        pred_disease = top3[0][0]
        conf = top3[0][1] * 100

        print("\n✅ Top Predictions:")
        for i, (d, p) in enumerate(top3, 1):
            print(f"{i}) {d}  ({p*100:.2f}%)")

        if conf >= 70:
            print("\n🤖 Confidence high → giving direct solution...\n")
            remedy = agent_final_remedy(symptoms, pred_disease)

            print(remedy)
            save_report(symptoms, pred_disease, conf, remedy)
            print("\n✅ Report saved: plant_report.txt\n")

        else:
            # ✅ NEW SAFETY CHECK
            if is_uncertain_case(top3):
                print("\n❌ It is not my type.")
                print("⚠️ Symptoms do not match known diseases confidently.\n")
                continue

            print("\n⚠️ Confidence LOW → Agent will ask follow-up questions...\n")

            questions = agent_followup_questions(symptoms, top3)
            print("🤖 Answer these questions:\n")
            print(questions)

            user_answers = input(
                "\nType your answers (example: 1-Yes, 2-No, 3-Yes): "
            ).strip()

            final_prompt = f"""
You are a plant doctor agent.

User symptoms: {symptoms}

Top predictions:
1) {top3[0][0]}
2) {top3[1][0]}
3) {top3[2][0]}

Follow up Qs:
{questions}

User answers:
{user_answers}

Decide the most correct disease from top predictions.
Reply ONLY disease name exactly.
"""
            final_disease = ask_ollama(final_prompt).strip()

            print(f"\n✅ Final decision by agent: {final_disease}\n")
            remedy = agent_final_remedy(symptoms, final_disease)

            print(remedy)
            save_report(symptoms, final_disease, conf, remedy)
            print("\n✅ Report saved: plant_report.txt\n")


if __name__ == "__main__":
    main()
