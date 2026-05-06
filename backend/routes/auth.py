"""Route: /api/auth – Authentication"""
from flask import Blueprint, jsonify, request

auth_bp = Blueprint('auth', __name__)

@auth_bp.route('/login', methods=['POST'])
def login():
    data = request.get_json()
    if data.get('email') == 'demo@pawcare.ai' and data.get('password') == 'demo123':
        return jsonify({'success': True, 'token': 'jwt-mock-token-xyz', 'user': {'name': 'Mohammad Shokin', 'email': data['email']}})
    return jsonify({'success': False, 'error': 'Invalid credentials'}), 401

@auth_bp.route('/register', methods=['POST'])
def register():
    data = request.get_json()
    return jsonify({'success': True, 'message': 'Account created', 'user': {'name': data.get('name'), 'email': data.get('email')}}), 201

@auth_bp.route('/me', methods=['GET'])
def me():
    return jsonify({'success': True, 'user': {'id': 'user_001', 'name': 'Mohammad Shokin', 'email': 'demo@pawcare.ai', 'plan': 'Premium'}})
