"""
PawCare AI – Flask Backend Application
Patent Project: AI-Powered Pet Care Platform
Author: Mohammad Shokin
"""

from flask import Flask, jsonify, request
from flask_cors import CORS
from datetime import datetime
import os

# ── App Factory ────────────────────────────────────────────────
def create_app():
    app = Flask(__name__)
    CORS(app)  # Allow frontend cross-origin requests

    app.config.update(
        SECRET_KEY=os.environ.get('SECRET_KEY', 'pawcare-dev-secret-2026'),
        MONGO_URI=os.environ.get('MONGO_URI', 'mongodb://localhost:27017/pawcare'),
        MYSQL_URI=os.environ.get('MYSQL_URI', 'mysql://root:password@localhost/pawcare'),
        DEBUG=os.environ.get('FLASK_DEBUG', 'true').lower() == 'true',
    )

    # Register blueprints
    from routes.pets       import pets_bp
    from routes.health     import health_bp
    from routes.reminders  import reminders_bp
    from routes.ai_routes  import ai_bp
    from routes.auth       import auth_bp
    from routes.vets       import vets_bp

    app.register_blueprint(pets_bp,       url_prefix='/api/pets')
    app.register_blueprint(health_bp,     url_prefix='/api/health')
    app.register_blueprint(reminders_bp,  url_prefix='/api/reminders')
    app.register_blueprint(ai_bp,         url_prefix='/api/ai')
    app.register_blueprint(auth_bp,       url_prefix='/api/auth')
    app.register_blueprint(vets_bp,       url_prefix='/api/vets')

    # ── Health check ───────────────────────────────────────────
    @app.route('/api/health-check')
    def health_check():
        return jsonify({
            'status': 'ok',
            'message': 'PawCare AI Backend is running',
            'version': '1.0.0',
            'timestamp': datetime.utcnow().isoformat(),
        })

    # ── Error handlers ─────────────────────────────────────────
    @app.errorhandler(404)
    def not_found(e):
        return jsonify({'error': 'Resource not found', 'code': 404}), 404

    @app.errorhandler(500)
    def server_error(e):
        return jsonify({'error': 'Internal server error', 'code': 500}), 500

    return app


if __name__ == '__main__':
    app = create_app()
    app.run(host='0.0.0.0', port=5000, debug=True)
