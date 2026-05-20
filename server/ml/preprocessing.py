import pandas as pd

from sklearn.preprocessing import StandardScaler

# Load dataset
def load_dataset(path):

    df = pd.read_csv(path)

    return df


# Select important features
def select_features(df):

    X = df[
        [
            'Age',
            'Annual Income (k$)',
            'Spending Score (1-100)'
        ]
    ]

    return X


# Scale features
def scale_features(X):

    scaler = StandardScaler()

    X_scaled = scaler.fit_transform(X)

    return X_scaled


# Complete preprocessing pipeline
def preprocess_data(path):

    # Load dataset
    df = load_dataset(path)

    # Select features
    X = select_features(df)

    # Scale features
    X_scaled = scale_features(X)

    return df, X_scaled