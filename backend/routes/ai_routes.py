"""
Route: /api/ai
AI/ML-powered health recommendations and anomaly detection
"""
from flask import Blueprint, jsonify, request
import random

ai_bp = Blueprint('ai', __name__)

# Simulated AI model inference (replace with real ML pipeline)
def run_anomaly_detection(vitals: dict, species: str) -> dict:
    """
    Stub for Isolation Forest anomaly detection.
    In production: load pre-trained model via joblib and predict.
    """
    normal_ranges = {
        'Dog': {'heart_rate': (60, 120), 'temperature': (37.5, 39.2)},
        'Cat': {'heart_rate': (120, 160), 'temperature': (38.0, 39.5)},
    }
    ranges = normal_ranges.get(species, normal_ranges['Dog'])
    anomalies = []
    hr = vitals.get('heart_rate', 0)
    temp = vitals.get('temperature', 0)
    if not (ranges['heart_rate'][0] <= hr <= ranges['heart_rate'][1]):
        anomalies.append({'field': 'heart_rate', 'value': hr, 'severity': 'high'})
    if not (ranges['temperature'][0] <= temp <= ranges['temperature'][1]):
        anomalies.append({'field': 'temperature', 'value': temp, 'severity': 'medium'})
    return {'anomalies': anomalies, 'is_anomalous': len(anomalies) > 0}

def predict_health_score(pet_data: dict) -> int:
    """
    Stub for LSTM health score predictor.
    In production: use TensorFlow/Keras model to predict 7-day score.
    """
    base = 100
    if pet_data.get('status') == 'alert':
        base -= 20
    activity = pet_data.get('vitals', {}).get('activity', 80)
    base -= max(0, (80 - activity) // 4)
    return max(0, min(100, base + random.randint(-3, 3)))

def generate_recommendations(pet: dict) -> list:
    """
    Stub for collaborative filtering recommendation engine.
    """
    recs = []
    vitals = pet.get('vitals', {})
    if vitals.get('activity', 100) < 60:
        recs.append({'type': 'exercise', 'priority': 'high',
            'message': f"Increase {pet['name']}'s daily activity – current level is below optimal.",
            'action': 'Add 20 min walk'})
    if vitals.get('temperature', 38.5) > 39.0:
        recs.append({'type': 'health', 'priority': 'urgent',
            'message': f"{pet['name']}'s temperature is elevated. Schedule vet visit.",
            'action': 'Book appointment'})
    recs.append({'type': 'diet', 'priority': 'low',
        'message': f"Consider adding fiber-rich foods to {pet['name']}'s diet.",
        'action': 'View diet plan'})
    return recs


@ai_bp.route('/analyze/<pet_id>', methods=['POST'])
def analyze_pet(pet_id):
    """Run full AI analysis for a pet."""
    data = request.get_json() or {}
    vitals = data.get('vitals', {'heart_rate': 85, 'temperature': 38.5, 'activity': 78})
    species = data.get('species', 'Dog')

    anomaly_result = run_anomaly_detection(vitals, species)
    health_score = predict_health_score(data)
    recommendations = generate_recommendations(data)

    return jsonify({
        'success': True,
        'pet_id': pet_id,
        'health_score': health_score,
        'anomaly_detection': anomaly_result,
        'recommendations': recommendations,
        'model_version': '2.4.0',
        'confidence': round(random.uniform(0.94, 0.999), 3),
    })

@ai_bp.route('/insights', methods=['GET'])
def get_insights():
    """Get all current AI insights."""
    insights = [
        {'icon': '🧠', 'title': 'Anomaly Detected', 'severity': 'warning',
         'body': "Luna's activity dropped 30%. Possible lethargy."},
        {'icon': '🍖', 'title': 'Diet Optimization', 'severity': 'info',
         'body': "Increase Buddy's fiber intake by 10%."},
        {'icon': '❤️', 'title': 'Heart Rate Normal', 'severity': 'success',
         'body': "Buddy's heart rate is 85 bpm – healthy range."},
        {'icon': '⚠️', 'title': 'Overdue Vaccine', 'severity': 'danger',
         'body': "Luna's FeLV vaccination is 4 months overdue."},
    ]
    return jsonify({'success': True, 'data': insights, 'count': len(insights)})

@ai_bp.route('/predict/health-score/<pet_id>', methods=['GET'])
def predict_score(pet_id):
    """Predict next 7 days health score trajectory."""
    scores = [random.randint(70, 95) for _ in range(7)]
    return jsonify({'success': True, 'pet_id': pet_id, 'forecast_7d': scores})
