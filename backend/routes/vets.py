"""Route: /api/vets – Nearby vet clinics and appointments"""
from flask import Blueprint, jsonify, request

vets_bp = Blueprint('vets', __name__)

VETS = [
    {'id': 1, 'name': 'PetCare Emergency Clinic', 'distance_km': 0.8, 'phone': '+91-9876-543210', 'rating': 4.9, 'open': True, 'address': '12, Park Street, Bengaluru'},
    {'id': 2, 'name': 'Animal Health Centre',     'distance_km': 1.4, 'phone': '+91-9876-000111', 'rating': 4.7, 'open': True, 'address': '45, MG Road, Bengaluru'},
    {'id': 3, 'name': 'City Pet Hospital',        'distance_km': 2.1, 'phone': '+91-9123-456789', 'rating': 4.8, 'open': False,'address': '88, Brigade Road, Bengaluru'},
]

@vets_bp.route('/', methods=['GET'])
def get_vets():
    return jsonify({'success': True, 'data': VETS})

@vets_bp.route('/appointment', methods=['POST'])
def book_appointment():
    data = request.get_json()
    return jsonify({'success': True, 'message': 'Appointment booked', 'confirmation_id': 'APT-2026-0001', 'data': data}), 201
