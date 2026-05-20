from flask import Flask, request, jsonify
from flask_cors import CORS
import numpy as np
import pandas as pd
import joblib
import os

app = Flask(__name__)
CORS(app)  # allow React frontend

# =========================
# LOAD MODEL + SCALER
# =========================
MODEL_PATH = "models/kmeans_model.pkl"
SCALER_PATH = "models/scaler.pkl"

model = joblib.load(MODEL_PATH)
scaler = joblib.load(SCALER_PATH)

# Store uploaded results in memory (simple approach)
customer_data = []

# =========================
# HOME ROUTE
# =========================
@app.route("/")
def home():
    return jsonify({
        "message": "AI Customer Segmentation API Running"
    })

# =========================
# SINGLE PREDICTION
# =========================
@app.route("/predict", methods=["POST"])
def predict():
    try:
        data = request.json

        age = data["age"]
        income = data["income"]
        score = data["score"]

        input_data = np.array([[age, income, score]])
        scaled = scaler.transform(input_data)

        cluster = model.predict(scaled)[0]

        labels = {
            0: "Low Value Customer",
            1: "Medium Value Customer",
            2: "High Value Customer",
            3: "Careful Customer",
            4: "Target Customer"
        }

        return jsonify({
            "cluster": int(cluster),
            "label": labels.get(cluster, "Unknown")
        })

    except Exception as e:
        return jsonify({"error": str(e)}), 500


# =========================
# CSV UPLOAD + CLUSTERING
# =========================
@app.route("/upload", methods=["POST"])
def upload_file():
    try:
        file = request.files["file"]

        if not file:
            return jsonify({"error": "No file uploaded"}), 400

        df = pd.read_csv(file)

        required_cols = [
            "Age",
            "Annual Income (k$)",
            "Spending Score (1-100)"
        ]

        if not all(col in df.columns for col in required_cols):
            return jsonify({
                "error": f"CSV must contain columns: {required_cols}"
            }), 400

        X = df[required_cols]

        scaled = scaler.transform(X)
        clusters = model.predict(scaled)

        df["Cluster"] = clusters

        global customer_data
        customer_data = df.to_dict(orient="records")

        return jsonify({
            "message": "File processed successfully",
            "result": customer_data
        })

    except Exception as e:
        return jsonify({"error": str(e)}), 500


# =========================
# GET ALL CUSTOMERS (for dashboard)
# =========================
@app.route("/clusters", methods=["GET"])
def get_clusters():
    return jsonify({
        "result": customer_data
    })


# =========================
# RUN SERVER
# =========================
if __name__ == "__main__":
    app.run(debug=True, port=5000)