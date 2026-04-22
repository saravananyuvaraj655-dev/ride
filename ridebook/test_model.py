import joblib

# Load model
model = joblib.load("traffic_model.pkl")

# Test input (example)
# Format: [time_of_day, day_of_week, distance_km, weather]
# weather: 0 = clear, 1 = rain

test_data = [
    [8, 1, 5.0, 0],   # Morning weekday
    [14, 3, 7.0, 0],  # Afternoon
    [18, 4, 6.0, 1],  # Evening + rain
    [22, 6, 4.0, 0]   # Night weekend
]

# Predict
predictions = model.predict(test_data)

# Print results
for i, pred in enumerate(predictions):
    print(f"Input: {test_data[i]} → Traffic Level: {pred}")