"""Route: /api/reminders – Reminder management"""
from flask import Blueprint, jsonify, request

reminders_bp = Blueprint('reminders', __name__)

REMINDERS = [
    {'id': 1, 'pet_id': '1', 'title': 'Buddy – Flea Treatment', 'time': '2026-05-07T18:00:00Z', 'type': 'medication', 'urgency': 'high', 'done': False},
    {'id': 2, 'pet_id': '2', 'title': 'Luna – Vet Checkup',     'time': '2026-05-08T10:00:00Z', 'type': 'checkup',    'urgency': 'medium', 'done': False},
    {'id': 3, 'pet_id': '2', 'title': 'Luna – FeLV Vaccine',    'time': '2026-05-10T11:00:00Z', 'type': 'vaccine',    'urgency': 'high', 'done': False},
]

@reminders_bp.route('/', methods=['GET'])
def get_reminders():
    return jsonify({'success': True, 'data': REMINDERS})

@reminders_bp.route('/', methods=['POST'])
def create_reminder():
    data = request.get_json()
    new_rem = {**data, 'id': len(REMINDERS)+1, 'done': False}
    REMINDERS.append(new_rem)
    return jsonify({'success': True, 'data': new_rem}), 201

@reminders_bp.route('/<int:rem_id>/done', methods=['PATCH'])
def mark_done(rem_id):
    for r in REMINDERS:
        if r['id'] == rem_id:
            r['done'] = True
            return jsonify({'success': True, 'data': r})
    return jsonify({'success': False, 'error': 'Reminder not found'}), 404

@reminders_bp.route('/<int:rem_id>', methods=['DELETE'])
def delete_reminder(rem_id):
    global REMINDERS
    REMINDERS = [r for r in REMINDERS if r['id'] != rem_id]
    return jsonify({'success': True, 'message': 'Reminder deleted'})
