import { useState, useEffect } from 'react';

const Dashboard = () => {
    const [rentals, setRentals] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch('http://127.0.0.1:5000/api/rentals')
            .then(res => res.json())
            .then(data => {
                setRentals(data);
                setLoading(false);
            })
            .catch(err => {
                console.error("Error fetching rentals:", err);
                setLoading(false);
            });
    }, []);

    return (
        <div className="container" style={{ paddingTop: '120px', paddingBottom: '80px' }}>
            <h2 style={{ fontSize: '2.5rem', marginBottom: '10px' }}>Your <span style={{ color: 'var(--accent-color)' }}>Bookings</span></h2>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '40px' }}>Manage your active and past rentals.</p>

            {loading ? (
                <div style={{ textAlign: 'center', padding: '50px' }}>Loading bookings...</div>
            ) : rentals.length === 0 ? (
                <div className="card glass" style={{ textAlign: 'center', padding: '50px' }}>
                    <h3>No bookings found</h3>
                    <p style={{ color: 'var(--text-secondary)' }}>You haven't booked any cars yet.</p>
                </div>
            ) : (
                <div className="card glass" style={{ overflowX: 'auto' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                        <thead>
                            <tr style={{ borderBottom: '1px solid var(--card-border)' }}>
                                <th style={{ padding: '15px' }}>ID</th>
                                <th style={{ padding: '15px' }}>Car</th>
                                <th style={{ padding: '15px' }}>Dates</th>
                                <th style={{ padding: '15px' }}>Total Price</th>
                                <th style={{ padding: '15px' }}>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {rentals.map(rental => (
                                <tr key={rental.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                                    <td style={{ padding: '15px', color: 'var(--text-secondary)' }}>#{rental.id}</td>
                                    <td style={{ padding: '15px', fontWeight: 'bold' }}>
                                        {rental.car_brand} {rental.car_name}
                                    </td>
                                    <td style={{ padding: '15px' }}>
                                        {new Date(rental.start_date).toLocaleDateString()} - {new Date(rental.end_date).toLocaleDateString()}
                                    </td>
                                    <td style={{ padding: '15px' }}>${rental.total_price}</td>
                                    <td style={{ padding: '15px' }}>
                                        <span style={{
                                            background: 'rgba(16, 185, 129, 0.2)',
                                            color: '#34d399',
                                            padding: '5px 10px',
                                            borderRadius: '20px',
                                            fontSize: '0.8rem',
                                            fontWeight: '600',
                                            textTransform: 'uppercase'
                                        }}>
                                            {rental.status}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
};

export default Dashboard;
