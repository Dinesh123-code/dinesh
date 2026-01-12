import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navStyle = {
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        zIndex: 1000,
        transition: 'all 0.3s ease',
        padding: scrolled ? '15px 0' : '25px 0',
        background: scrolled ? 'rgba(5, 5, 5, 0.8)' : 'transparent',
        backdropFilter: scrolled ? 'blur(10px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(255,255,255,0.1)' : 'none'
    };

    return (
        <nav style={navStyle}>
            <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Link to="/" style={{ fontSize: '1.5rem', fontWeight: '700', letterSpacing: '1px' }}>
                    LUXE<span style={{ color: 'var(--accent-color)' }}>RIDE</span>
                </Link>

                <div style={{ display: 'flex', gap: '30px', alignItems: 'center' }}>
                    <Link to="/" style={{ color: 'var(--text-secondary)', fontWeight: '500' }}>Home</Link>
                    <Link to="/cars" style={{ color: 'var(--text-secondary)', fontWeight: '500' }}>Fleet</Link>
                    <Link to="/dashboard" style={{ color: 'var(--text-secondary)', fontWeight: '500' }}>Bookings</Link>
                    <Link to="/login" className="btn btn-primary" style={{ padding: '8px 20px', fontSize: '0.9rem' }}>
                        Sign In
                    </Link>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
