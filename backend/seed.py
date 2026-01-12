from app import create_app
from models import db, Car, User

app = create_app()

with app.app_context():
    # Clear existing data
    db.drop_all()
    db.create_all()

    # Cars
    cars = [
        Car(
            name="Model S Plaid", 
            brand="Tesla", 
            type="Sedan", 
            price_per_day=189.0, 
            image_url="/assets/tesla.png", 
            description="The fastest production sedan on earth with 1020 horsepower."
        ),
        Car(
            name="911 Carrera S", 
            brand="Porsche", 
            type="Sports", 
            price_per_day=299.0, 
            image_url="/assets/porsche.png", 
            description="Timeless design, modern interpretation. The quintessential sports car."
        ),
        Car(
            name="G 63 AMG", 
            brand="Mercedes-Benz", 
            type="SUV", 
            price_per_day=349.0, 
            image_url="/assets/mercedes.png", 
            description="Stronger than time. The G-Class combines luxury with off-road capability."
        ),
        Car(
            name="Mustang GT", 
            brand="Ford", 
            type="Sports", 
            price_per_day=119.0, 
            image_url="/assets/mustang.png", 
            description="Pure American muscle with a roaring V8 engine."
        ),
        Car(
            name="Huracán Evo", 
            brand="Lamborghini", 
            type="Supercar", 
            price_per_day=899.0, 
            image_url="/assets/lambo.png", 
            description="Every day amplified. The evolution of the most successful V10 Lamborghini."
        ),
        Car(
            name="Ghost", 
            brand="Rolls-Royce", 
            type="Luxury", 
            price_per_day=1200.0, 
            image_url="https://images.unsplash.com/photo-1631295868223-63260951cb28?auto=format&fit=crop&w=1000&q=80", 
            description="The purest expression of Rolls-Royce. Effortless and immersive."
        )
    ]
    
    db.session.add_all(cars)
    
    # Users
    demo_user = User(username='demo', email='demo@example.com', password_hash='hashed_secret', is_admin=False)
    admin_user = User(username='admin', email='admin@example.com', password_hash='hashed_secret', is_admin=True)
    
    db.session.add(demo_user)
    db.session.add(admin_user)
    
    db.session.commit()
    print("Database seeded successfully!")
