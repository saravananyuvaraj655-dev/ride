import numpy as np
import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import accuracy_score
import joblib

# Load dataset
df = pd.read_csv("traffic.csv")

print("Sample Data:")


# 🔥 Remove is_peak_hour column
if "is_peak_hour" in df.columns:
    df = df.drop("is_peak_hour", axis=1)
print(df.head())
# Features and Target
X = df.drop("traffic_level", axis=1)
y = df["traffic_level"]

# Train-test split
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42
)

# Model
model = RandomForestClassifier(
    n_estimators=100,
    random_state=42
)

# Train model
model.fit(X_train, y_train)

# Predictions
y_pred = model.predict(X_test)

# Accuracy
accuracy = accuracy_score(y_test, y_pred)
print("Model Accuracy:", accuracy)

# Save model
joblib.dump(model, "traffic_model.pkl")

print("✅ Model trained and saved successfully!")