from flask import Blueprint, request, jsonify
from models import db, Car, Rental, User
from datetime import datetime

api_bp = Blueprint('api', __name__)

# --- Car Routes ---

@api_bp.route('/cars', methods=['GET'])
def get_cars():
    cars = Car.query.all()
    return jsonify([car.to_dict() for car in cars])

@api_bp.route('/cars/<int:id>', methods=['GET'])
def get_car(id):
    car = Car.query.get_or_404(id)
    return jsonify(car.to_dict())

@api_bp.route('/cars', methods=['POST'])
def add_car():
    data = request.json
    new_car = Car(
        name=data['name'],
        brand=data['brand'],
        type=data['type'],
        price_per_day=data['price_per_day'],
        image_url=data.get('image_url'),
        description=data.get('description')
    )
    db.session.add(new_car)
    db.session.commit()
    return jsonify(new_car.to_dict()), 201

# --- Rental Routes ---

@api_bp.route('/rentals', methods=['POST'])
def create_rental():
    data = request.json
    # Basic date parsing
    start = datetime.fromisoformat(data['start_date'])
    end = datetime.fromisoformat(data['end_date'])
    
    # Calculate days 
    delta = end - start
    days = max(1, delta.days) # Minimum 1 day

    car = Car.query.get(data['car_id'])
    if not car:
        return jsonify({'error': 'Car not found'}), 404
        
    total_price = days * car.price_per_day

    new_rental = Rental(
        user_id=data['user_id'], # In a real app, get this from session/token
        car_id=data['car_id'],
        start_date=start,
        end_date=end,
        total_price=total_price
    )
    db.session.add(new_rental)
    db.session.commit()
    return jsonify(new_rental.to_dict()), 201

@api_bp.route('/rentals', methods=['GET'])
def get_rentals():
    # In a real app, filtering by user would happen here
    rentals = Rental.query.all()
    results = []
    for rental in rentals:
        car = Car.query.get(rental.car_id)
        data = rental.to_dict()
        data['car_name'] = car.name if car else 'Unknown Car'
        data['car_brand'] = car.brand if car else 'Unknown Brand'
        results.append(data)
    return jsonify(results)

# --- Seed Route (Dev only) ---
@api_bp.route('/seed', methods=['POST'])
def seed_db():
    if Car.query.first():
        return jsonify({'message': 'DB already seeded'}), 200
    
    cars = [
        Car(name="Model S Plaid", brand="Tesla", type="Sedan", price_per_day=150.0, image_url="https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format", description="The fastest production sedan on earth."),
        Car(name="911 Carrera", brand="Porsche", type="Sports", price_per_day=250.0, image_url="https://images.unsplash.com/photo-1503376763036-066120622c74?auto=format", description="Timeless design, modern interpretation."),
        Car(name="G-Class", brand="Mercedes-Benz", type="SUV", price_per_day=300.0, image_url="https://images.unsplash.com/photo-1520050206274-284347c66d69?auto=format", description="Stronger than time."),
        Car(name="Mustang GT", brand="Ford", type="Sports", price_per_day=120.0, image_url="https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format", description="Pure American muscle."),
    ]
    
    db.session.add_all(cars)
    
    # Add a demo user
    if not User.query.filter_by(username='demo').first():
        user = User(username='demo', email='demo@example.com', password_hash='hashed_secret', is_admin=False)
        db.session.add(user)
        
    db.session.commit()
    return jsonify({'message': 'Database seeded successfully'}), 201
