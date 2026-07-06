import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

import { useAuth } from '../context/AuthContext';

const Navbar = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <nav className="navbar navbar-expand-lg navbar-light custom-nav sticky-top py-3">
            <div className="container">
                <Link className="navbar-brand fw-bold text-primary" to="/">
                    <i className="bi bi-heart-pulse-fill me-2"></i>
                    CareSync
                </Link>
                <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
                    <span className="navbar-toggler-icon"></span>
                </button>
                <div className="collapse navbar-collapse justify-content-end" id="navbarNav">
                    <ul className="navbar-nav align-items-center">
                        <li className="nav-item">
                            <Link className="nav-link" to="/">Home</Link>
                        </li>
                        {user ? (
                            <>
                                <li className="nav-item">
                                    <Link className="nav-link" to="/patient/dashboard">Dashboard ({user.role})</Link>
                                </li>
                                <li className="nav-item ms-lg-3">
                                    <button onClick={handleLogout} className="btn btn-outline-danger rounded-pill px-4">Logout</button>
                                </li>
                            </>
                        ) : (
                            <li className="nav-item ms-lg-3">
                                <Link className="btn custom-btn" to="/login">Sign In</Link>
                            </li>
                        )}
                    </ul>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
