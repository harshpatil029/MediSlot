import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { authService } from '../services/api';

const Register = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        userDetails: {
            firstName: '',
            lastName: '',
            email: '',
            password: '',
            phone: '',
            dob: '',
            regAmount: 500
        },
        gender: 'MALE',
        bloodGroup: 'O_POSITIVE',
        familyHistory: ''
    });

    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');
    const [error, setError] = useState(false);

    const handleUserChange = (e) => {
        setFormData({
            ...formData,
            userDetails: {
                ...formData.userDetails,
                [e.target.name]: e.target.value
            }
        });
    };

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMessage('');
        setError(false);
        
        try {
            await authService.registerPatient(formData);
            setMessage('Registration successful! Redirecting to login...');
            setTimeout(() => {
                navigate('/login');
            }, 2000);
        } catch (err) {
            setError(true);
            setMessage(err.response?.data?.message || 'Registration failed. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="row justify-content-center align-items-center mb-5 mt-4">
            <div className="col-12 col-md-10 col-lg-8">
                <div className="glass-card p-5">
                    <div className="text-center mb-4">
                        <div className="bg-primary bg-opacity-10 rounded-circle d-inline-flex p-3 mb-3">
                            <h2 className="text-primary m-0">📝</h2>
                        </div>
                        <h3 className="fw-bold">Create an Account</h3>
                        <p className="text-muted">Register as a patient to book appointments.</p>
                    </div>

                    {message && (
                        <div className={`alert ${error ? 'alert-danger' : 'alert-success'} border-0 rounded-3 shadow-sm`}>
                            {message}
                        </div>
                    )}

                    <form onSubmit={handleSubmit}>
                        <h5 className="mb-3 text-primary border-bottom pb-2">Personal Details</h5>
                        <div className="row g-3 mb-4">
                            <div className="col-md-6">
                                <label className="form-label text-muted small fw-bold">First Name</label>
                                <input type="text" className="form-control bg-light border-0 shadow-none" name="firstName" value={formData.userDetails.firstName} onChange={handleUserChange} required />
                            </div>
                            <div className="col-md-6">
                                <label className="form-label text-muted small fw-bold">Last Name</label>
                                <input type="text" className="form-control bg-light border-0 shadow-none" name="lastName" value={formData.userDetails.lastName} onChange={handleUserChange} required />
                            </div>
                            <div className="col-md-6">
                                <label className="form-label text-muted small fw-bold">Email Address</label>
                                <input type="email" className="form-control bg-light border-0 shadow-none" name="email" value={formData.userDetails.email} onChange={handleUserChange} required />
                            </div>
                            <div className="col-md-6">
                                <label className="form-label text-muted small fw-bold">Password</label>
                                <input type="password" className="form-control bg-light border-0 shadow-none" name="password" value={formData.userDetails.password} onChange={handleUserChange} required />
                            </div>
                            <div className="col-md-6">
                                <label className="form-label text-muted small fw-bold">Contact Number</label>
                                <input type="text" className="form-control bg-light border-0 shadow-none" name="phone" value={formData.userDetails.phone} onChange={handleUserChange} required />
                            </div>
                            <div className="col-md-6">
                                <label className="form-label text-muted small fw-bold">Date of Birth</label>
                                <input type="date" className="form-control bg-light border-0 shadow-none" name="dob" value={formData.userDetails.dob} onChange={handleUserChange} required />
                            </div>
                        </div>

                        <h5 className="mb-3 text-primary border-bottom pb-2">Medical Profile</h5>
                        <div className="row g-3 mb-4">
                            <div className="col-md-6">
                                <label className="form-label text-muted small fw-bold">Gender</label>
                                <select className="form-select bg-light border-0 shadow-none" name="gender" value={formData.gender} onChange={handleChange}>
                                    <option value="MALE">Male</option>
                                    <option value="FEMALE">Female</option>
                                    <option value="OTHER">Other</option>
                                </select>
                            </div>
                            <div className="col-md-6">
                                <label className="form-label text-muted small fw-bold">Blood Group</label>
                                <select className="form-select bg-light border-0 shadow-none" name="bloodGroup" value={formData.bloodGroup} onChange={handleChange}>
                                    <option value="A_POSITIVE">A+</option>
                                    <option value="A_NEGATIVE">A-</option>
                                    <option value="B_POSITIVE">B+</option>
                                    <option value="B_NEGATIVE">B-</option>
                                    <option value="O_POSITIVE">O+</option>
                                    <option value="O_NEGATIVE">O-</option>
                                    <option value="AB_POSITIVE">AB+</option>
                                    <option value="AB_NEGATIVE">AB-</option>
                                </select>
                            </div>
                            <div className="col-12">
                                <label className="form-label text-muted small fw-bold">Family Medical History</label>
                                <textarea className="form-control bg-light border-0 shadow-none" name="familyHistory" rows="2" value={formData.familyHistory} onChange={handleChange} placeholder="Any known hereditary conditions in the family..."></textarea>
                            </div>
                        </div>

                        <div className="d-grid gap-2 mt-4">
                            <button type="submit" className="btn btn-primary btn-lg rounded-pill shadow-sm py-3 fw-bold" disabled={loading}>
                                {loading ? 'Registering...' : 'Complete Registration'}
                            </button>
                        </div>
                        
                        <div className="text-center mt-4">
                            <span className="text-muted">Already have an account? </span>
                            <Link to="/login" className="text-primary text-decoration-none fw-bold">Sign In here</Link>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Register;
