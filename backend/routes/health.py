"""Route: /api/health – Vitals and health record management"""
from flask import Blueprint, jsonify, request
from datetime import datetime, timedelta
import random

health_bp = Blueprint('health', __name__)

@health_bp.route('/<pet_id>/vitals/history', methods=['GET'])
def vitals_history(pet_id):
    """Get 7-day vitals history for a pet."""
    labels = [(datetime.now() - timedelta(days=i)).strftime('%a') for i in range(6,-1,-1)]
    return jsonify({
        'success': True, 'pet_id': pet_id,
        'labels': labels,
        'heart_rate': [random.randint(78, 92) for _ in range(7)],
        'temperature': [round(random.uniform(38.0, 39.0), 1) for _ in range(7)],
        'activity': [random.randint(55, 95) for _ in range(7)],
        'weight': [round(28.0 + random.uniform(-0.3, 0.3), 1) for _ in range(7)],
    })

@health_bp.route('/<pet_id>/alerts', methods=['GET'])
def get_alerts(pet_id):
    """Get active health alerts for a pet."""
    alerts = [
        {'id': 1, 'type': 'warning', 'title': 'Elevated Temperature',
         'body': 'Temperature above 39°C – monitor closely.', 'timestamp': '2026-05-07T00:00:00Z'},
        {'id': 2, 'type': 'info', 'title': 'Flea Treatment Due',
         'body': 'Monthly flea treatment due today.', 'timestamp': '2026-05-07T00:00:00Z'},
    ]
    return jsonify({'success': True, 'pet_id': pet_id, 'data': alerts})

@health_bp.route('/<pet_id>/record', methods=['POST'])
def add_health_record(pet_id):
    """Add a new health record entry."""
    data = request.get_json()
    return jsonify({'success': True, 'message': 'Health record added', 'data': data}), 201
