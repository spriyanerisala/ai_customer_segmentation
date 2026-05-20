import pandas as pd
import joblib
from sklearn.cluster import KMeans
from sklearn.preprocessing import StandardScaler

# Load dataset
df = pd.read_csv('../dataset/Mall_Customers.csv')

# Features
X = df[['Age', 'Annual Income (k$)', 'Spending Score (1-100)']]

# Scale
scaler = StandardScaler()
X_scaled = scaler.fit_transform(X)

# Train model
model = KMeans(n_clusters=5, random_state=42)
model.fit(X_scaled)

# ✅ SAVE BOTH FILES (THIS IS THE FIX)
joblib.dump(model, '../models/kmeans_model.pkl')
joblib.dump(scaler, '../models/scaler.pkl')

print("✅ Model + Scaler saved successfully!")