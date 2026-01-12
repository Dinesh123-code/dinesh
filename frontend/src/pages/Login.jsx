import { useState } from 'react';

const Login = () => {
    return (
        <div style={{
            height: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            paddingTop: '80px'
        }}>
            <div className="card glass" style={{ width: '100%', maxWidth: '400px', padding: '40px' }}>
                <h2 style={{ textAlign: 'center', marginBottom: '10px' }}>Welcome Back</h2>
                <p style={{ textAlign: 'center', color: 'var(--text-secondary)', marginBottom: '30px' }}>Sign in to continue to LuxeRide</p>

                <form>
                    <div style={{ marginBottom: '20px' }}>
                        <label style={{ display: 'block', marginBottom: '8px', fontSize: '0.9rem' }}>Email Address</label>
                        <input type="email" style={{
                            width: '100%',
                            padding: '12px',
                            background: 'rgba(0,0,0,0.2)',
                            border: '1px solid var(--card-border)',
                            borderRadius: '8px',
                            color: 'white',
                            outline: 'none'
                        }} placeholder="john@example.com" />
                    </div>
                    <div style={{ marginBottom: '30px' }}>
                        <label style={{ display: 'block', marginBottom: '8px', fontSize: '0.9rem' }}>Password</label>
                        <input type="password" style={{
                            width: '100%',
                            padding: '12px',
                            background: 'rgba(0,0,0,0.2)',
                            border: '1px solid var(--card-border)',
                            borderRadius: '8px',
                            color: 'white',
                            outline: 'none'
                        }} placeholder="••••••••" />
                    </div>

                    <button className="btn btn-primary" style={{ width: '100%' }}>Sign In</button>
                </form>
            </div>
        </div>
    );
};

export default Login;
