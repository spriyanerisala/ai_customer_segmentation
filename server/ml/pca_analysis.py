import pandas as pd
import matplotlib.pyplot as plt

from sklearn.decomposition import PCA
from sklearn.preprocessing import StandardScaler

# Dataset

df = pd.read_csv('../dataset/Mall_Customers.csv')

X = df[['Age', 'Annual Income (k$)', 'Spending Score (1-100)']]

# Scaling

scaler = StandardScaler()
X_scaled = scaler.fit_transform(X)

# PCA

pca = PCA(n_components=2)

reduced = pca.fit_transform(X_scaled)

# Plot

plt.scatter(reduced[:,0], reduced[:,1])

plt.xlabel('PCA 1')
plt.ylabel('PCA 2')

plt.show()