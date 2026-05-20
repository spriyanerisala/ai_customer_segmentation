import pandas as pd

from sklearn.cluster import DBSCAN
from sklearn.preprocessing import StandardScaler

# Dataset

df = pd.read_csv('../dataset/Mall_Customers.csv')

X = df[['Age', 'Annual Income (k$)', 'Spending Score (1-100)']]

# Scaling

scaler = StandardScaler()
X_scaled = scaler.fit_transform(X)

# DBSCAN

model = DBSCAN(eps=0.5, min_samples=5)

labels = model.fit_predict(X_scaled)

print(labels)