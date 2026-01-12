from flask import Flask
from flask_cors import CORS
from models import db
from routes import api_bp
import os

def create_app():
    app = Flask(__name__)
    CORS(app)

    # Database Configuration
    base_dir = os.path.abspath(os.path.dirname(__file__))
    app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///' + os.path.join(base_dir, 'car_rental.db')
    app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

    # Initialize Extensions
    db.init_app(app)

    # Register Blueprints
    app.register_blueprint(api_bp, url_prefix='/api')


    with app.app_context():
        db.create_all()

    @app.route('/')
    def index():
        return "Backend is running! Use /api for API endpoints."

    return app

if __name__ == '__main__':
    app = create_app()
    app.run(debug=True, port=5000)
