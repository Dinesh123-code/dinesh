import { Link } from 'react-router-dom';

const Home = () => {
    return (
        <div className="home">
            {/* Hero Section */}
            <section style={{
                height: '100vh',
                display: 'flex',
                alignItems: 'center',
                background: 'linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.8)), url("https://images.unsplash.com/photo-1503376763036-066120622c74?auto=format&fit=crop&w=1920&q=80")',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                position: 'relative'
            }}>
                <div className="container animate-fade-in">
                    <h1 style={{ fontSize: '4rem', fontWeight: '800', maxWidth: '800px', lineHeight: '1.1', marginBottom: '20px' }}>
                        Drive the <span style={{ color: 'var(--accent-color)' }}>Extraordinary</span>
                    </h1>
                    <p style={{ fontSize: '1.2rem', color: 'var(--text-secondary)', maxWidth: '600px', marginBottom: '40px' }}>
                        Experience the thrill of the world's most exclusive cars. Premium rentals for those who demand the best.
                    </p>
                    <div style={{ display: 'flex', gap: '20px' }}>
                        <Link to="/cars" className="btn btn-primary">View Fleet</Link>
                        <Link to="/about" className="btn btn-outline">Learn More</Link>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
