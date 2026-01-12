import { useState, useEffect } from 'react';
import BookingModal from '../components/BookingModal';

const Cars = () => {
    const [cars, setCars] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedCar, setSelectedCar] = useState(null);

    useEffect(() => {
        fetch('http://127.0.0.1:5000/api/cars')
            .then(res => res.json())
            .then(data => {
                setCars(data);
                setLoading(false);
            })
            .catch(err => {
                console.error("Error fetching cars:", err);
                setLoading(false);
            });
    }, []);

    const handleBook = async (bookingData) => {
        // Hardcoded user_id for demo purposes
        const payload = {
            ...bookingData,
            user_id: 1
        };

        const response = await fetch('http://127.0.0.1:5000/api/rentals', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(payload),
        });

        if (!response.ok) {
            throw new Error('Booking failed');
        }

        const data = await response.json();
        alert(`Booking Confirmed! Reference ID: ${data.id}`);
    };

    const gridStyle = {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
        gap: '30px',
        marginTop: '50px'
    };

    return (
        <div className="container" style={{ paddingTop: '120px', paddingBottom: '80px' }}>
            <h2 style={{ fontSize: '2.5rem', marginBottom: '10px' }}>Our Elite <span style={{ color: 'var(--accent-color)' }}>Fleet</span></h2>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '40px' }}>Select from our curated collection of premium vehicles.</p>

            {loading ? (
                <div style={{ textAlign: 'center', padding: '50px' }}>Loading fleet...</div>
            ) : (
                <div style={gridStyle}>
                    {cars.map(car => (
                        <div key={car.id} className="card">
                            <div style={{
                                height: '200px',
                                background: `url(${car.image_url}) center/cover`,
                                borderRadius: '12px',
                                marginBottom: '20px'
                            }}></div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                                <h3 style={{ fontSize: '1.4rem' }}>{car.name}</h3>
                                <span style={{
                                    background: 'rgba(59, 130, 246, 0.1)',
                                    color: 'var(--accent-color)',
                                    padding: '5px 10px',
                                    borderRadius: '20px',
                                    fontSize: '0.8rem',
                                    fontWeight: '600'
                                }}>{car.brand}</span>
                            </div>
                            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '20px', height: '40px', overflow: 'hidden' }}>{car.description}</p>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--card-border)', paddingTop: '20px' }}>
                                <span style={{ fontSize: '1.2rem', fontWeight: '700' }}>${car.price_per_day}<span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', fontWeight: '400' }}>/day</span></span>
                                <button
                                    className="btn btn-primary"
                                    style={{ padding: '8px 20px', fontSize: '0.9rem' }}
                                    onClick={() => setSelectedCar(car)}
                                >
                                    Book Now
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {selectedCar && (
                <BookingModal
                    car={selectedCar}
                    onClose={() => setSelectedCar(null)}
                    onBook={handleBook}
                />
            )}
        </div>
    );
};

export default Cars;
