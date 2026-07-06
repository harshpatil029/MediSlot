import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { authService } from '../services/api';

const Login = () => {
    const [credentials, setCredentials] = useState({ email: '', password: '' });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleChange = (e) => {
        setCredentials({ ...credentials, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        try {
            const data = await authService.login(credentials);
            login(data.jwt);
            // Redirect based on role if needed, or just to home
            navigate('/');
        } catch (err) {
            setError(err.response?.data?.message || 'Login failed. Please check your credentials.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="row justify-content-center align-items-center" style={{ minHeight: '70vh' }}>
            <div className="col-12 col-md-6 col-lg-5">
                <div className="glass-card p-5">
                    <div className="text-center mb-4">
                        <div className="bg-primary bg-opacity-10 rounded-circle d-inline-flex p-3 mb-3">
                            <h2 className="text-primary m-0">🔐</h2>
                        </div>
                        <h3 className="fw-bold">Welcome Back</h3>
                        <p className="text-muted">Please sign in to your account</p>
                    </div>

                    {error && <div className="alert alert-warning border-0 rounded-3 shadow-sm">{error}</div>}

                    <form onSubmit={handleSubmit}>
                        <div className="mb-4">
                            <label className="form-label text-muted small fw-bold text-uppercase">Email Address</label>
                            <input 
                                type="email" 
                                className="form-control form-control-lg bg-light border-0 shadow-none px-4" 
                                name="email"
                                value={credentials.email}
                                onChange={handleChange}
                                placeholder="name@example.com"
                                required 
                            />
                        </div>
                        <div className="mb-4">
                            <label className="form-label text-muted small fw-bold text-uppercase">Password</label>
                            <input 
                                type="password" 
                                className="form-control form-control-lg bg-light border-0 shadow-none px-4" 
                                name="password"
                                value={credentials.password}
                                onChange={handleChange}
                                placeholder="••••••••"
                                required 
                            />
                        </div>
                        <div className="d-grid gap-2 mt-5">
                            <button type="submit" className="btn btn-primary btn-lg rounded-pill shadow-sm py-3 fw-bold" disabled={loading}>
                                {loading ? 'Signing in...' : 'Sign In'}
                            </button>
                        </div>
                        
                        <div className="text-center mt-4">
                            <span className="text-muted">Don't have an account? </span>
                            <Link to="/register" className="text-primary text-decoration-none fw-bold">Register here</Link>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Login;
