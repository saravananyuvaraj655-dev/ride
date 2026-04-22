from flask import Flask, request, jsonify
import joblib

app = Flask(__name__)

# Load trained model
model = joblib.load("traffic_model.pkl")

# Label mapping
labels = ["Low", "Medium", "High"]

@app.route("/")
def home():
    return "Traffic Prediction API Running 🚦"

@app.route("/predict", methods=["POST"])
def predict():
    data = request.json

    # Get values from request
    time_of_day = data["time_of_day"]
    day_of_week = data["day_of_week"]
    distance_km = data["distance_km"]
    weather = data["weather"]

    # Prepare input
    input_data = [[time_of_day, day_of_week, distance_km, weather]]

    # Predict
    prediction = model.predict(input_data)[0]

    return jsonify({
        "traffic_level": int(prediction),
        "traffic_label": labels[prediction]
    })

if __name__ == "__main__":
    app.run(debug=True)