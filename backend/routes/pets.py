"""
Route: /api/pets
Handles pet profile CRUD operations
"""
from flask import Blueprint, jsonify, request

pets_bp = Blueprint('pets', __name__)

# Mock data (replace with MongoDB queries in production)
PETS = [
    {
        '_id': '1', 'name': 'Buddy', 'species': 'Dog', 'breed': 'Golden Retriever',
        'age': 3, 'weight': 28.0, 'owner_id': 'user_001', 'status': 'healthy',
        'health_score': 92, 'dob': '2022-03-15', 'microchip': 'MC-882934-X',
        'vitals': {'heart_rate': 85, 'temperature': 38.5, 'activity': 78},
        'diet': {'type': 'Balanced', 'calories': 1400, 'meals_per_day': 2},
    },
    {
        '_id': '2', 'name': 'Luna', 'species': 'Cat', 'breed': 'Persian',
        'age': 2, 'weight': 4.2, 'owner_id': 'user_001', 'status': 'alert',
        'health_score': 74, 'dob': '2023-07-20', 'microchip': 'MC-774521-Y',
        'vitals': {'heart_rate': 140, 'temperature': 39.2, 'activity': 45},
        'diet': {'type': 'Low-calorie', 'calories': 280, 'meals_per_day': 3},
    },
]

@pets_bp.route('/', methods=['GET'])
def get_pets():
    """Get all pets for the authenticated user."""
    return jsonify({'success': True, 'data': PETS, 'count': len(PETS)})

@pets_bp.route('/<pet_id>', methods=['GET'])
def get_pet(pet_id):
    """Get a specific pet by ID."""
    pet = next((p for p in PETS if p['_id'] == pet_id), None)
    if not pet:
        return jsonify({'success': False, 'error': 'Pet not found'}), 404
    return jsonify({'success': True, 'data': pet})

@pets_bp.route('/', methods=['POST'])
def create_pet():
    """Create a new pet profile."""
    data = request.get_json()
    required = ['name', 'species', 'breed']
    for field in required:
        if field not in data:
            return jsonify({'success': False, 'error': f'Missing field: {field}'}), 400
    new_pet = {**data, '_id': str(len(PETS) + 1), 'status': 'healthy', 'health_score': 100}
    PETS.append(new_pet)
    return jsonify({'success': True, 'data': new_pet, 'message': 'Pet created'}), 201

@pets_bp.route('/<pet_id>', methods=['PUT'])
def update_pet(pet_id):
    """Update pet profile."""
    data = request.get_json()
    for i, p in enumerate(PETS):
        if p['_id'] == pet_id:
            PETS[i].update(data)
            return jsonify({'success': True, 'data': PETS[i]})
    return jsonify({'success': False, 'error': 'Pet not found'}), 404

@pets_bp.route('/<pet_id>', methods=['DELETE'])
def delete_pet(pet_id):
    """Delete a pet profile."""
    global PETS
    PETS = [p for p in PETS if p['_id'] != pet_id]
    return jsonify({'success': True, 'message': 'Pet deleted'})

@pets_bp.route('/<pet_id>/vitals', methods=['GET'])
def get_vitals(pet_id):
    """Get current vitals for a pet."""
    pet = next((p for p in PETS if p['_id'] == pet_id), None)
    if not pet:
        return jsonify({'success': False, 'error': 'Pet not found'}), 404
    return jsonify({'success': True, 'pet_id': pet_id, 'vitals': pet['vitals']})

@pets_bp.route('/<pet_id>/vitals', methods=['POST'])
def log_vitals(pet_id):
    """Log new vitals for a pet."""
    data = request.get_json()
    return jsonify({'success': True, 'message': 'Vitals logged', 'data': data}), 201
