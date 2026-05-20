from flask import Flask, jsonify
from flask_cors import CORS

import pandas as pd
import joblib

from sklearn.preprocessing import StandardScaler

app = Flask(__name__)

CORS(app)

# Load dataset

df = pd.read_csv('./dataset/Mall_Customers.csv')

# Features

X = df[['Age', 'Annual Income (k$)', 'Spending Score (1-100)']]

# Scaling

scaler = StandardScaler()
X_scaled = scaler.fit_transform(X)

# Load model

model = joblib.load('models/kmeans_model.pkl')

# Predict clusters

clusters = model.predict(X_scaled)
df['Cluster'] = clusters

@app.route('/clusters', methods=['GET'])
def get_clusters():

    data = df.to_dict(orient='records')

    return jsonify(data)

if __name__ == '__main__':
    app.run(debug=True,port=5000)