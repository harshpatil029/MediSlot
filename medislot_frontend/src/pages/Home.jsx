import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
    return (
        <div>
            <div className="hero-section">
                <div className="container">
                    <h1 className="display-4 mb-4 mt-2">Modern Healthcare, <br/>Simplified.</h1>
                    <p className="lead mb-5 opacity-75">Connect with top-rated doctors and manage your appointments seamlessly from anywhere.</p>
                    <Link to="/login" className="btn btn-light btn-lg rounded-pill px-5 fw-bold text-primary shadow-sm" style={{transition: 'all 0.3s'}}>
                        Book an Appointment
                    </Link>
                </div>
            </div>

            <div className="row g-4 mt-2">
                <div className="col-md-4">
                    <div className="glass-card p-4 h-100 text-center">
                        <div className="bg-primary bg-opacity-10 rounded-circle d-inline-flex p-3 mb-3">
                            <h3 className="text-primary m-0">👨‍⚕️</h3>
                        </div>
                        <h5>Expert Doctors</h5>
                        <p className="text-muted">Access a wide network of qualified and experienced healthcare professionals.</p>
                    </div>
                </div>
                <div className="col-md-4">
                    <div className="glass-card p-4 h-100 text-center">
                        <div className="bg-success bg-opacity-10 rounded-circle d-inline-flex p-3 mb-3">
                            <h3 className="text-success m-0">📅</h3>
                        </div>
                        <h5>Easy Scheduling</h5>
                        <p className="text-muted">Book, reschedule or cancel your appointments with just a few clicks.</p>
                    </div>
                </div>
                <div className="col-md-4">
                    <div className="glass-card p-4 h-100 text-center">
                        <div className="bg-info bg-opacity-10 rounded-circle d-inline-flex p-3 mb-3">
                            <h3 className="text-info m-0">🔒</h3>
                        </div>
                        <h5>Secure Records</h5>
                        <p className="text-muted">Your medical data is encrypted and stored with bank-level security.</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Home;
