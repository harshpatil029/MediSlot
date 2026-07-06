import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { patientService } from '../services/api';

const PatientDashboard = () => {
    const { user } = useAuth();
    const [appointments, setAppointments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchAppointments = async () => {
            try {
                if (user && user.id) {
                    const data = await patientService.getUpcomingAppointments(user.id);
                    setAppointments(data);
                }
            } catch (err) {
                setError('Failed to fetch appointments. Please try again later.');
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        fetchAppointments();
    }, [user]);

    if (loading) return <div className="text-center mt-5"><div className="spinner-border text-primary" role="status"></div></div>;

    return (
        <div className="container mt-4">
            <div className="glass-card p-4 mb-4">
                <h3 className="fw-bold mb-0">Patient Dashboard</h3>
                <p className="text-muted">Welcome back, {user?.email}</p>
            </div>

            <div className="row">
                <div className="col-lg-8">
                    <div className="glass-card p-4">
                        <div className="d-flex justify-content-between align-items-center mb-4">
                            <h5 className="fw-bold m-0">Upcoming Appointments</h5>
                            <button className="btn btn-primary btn-sm rounded-pill px-3">New Appointment</button>
                        </div>

                        {error && <div className="alert alert-danger">{error}</div>}

                        {appointments.length > 0 ? (
                            <div className="table-responsive">
                                <table className="table table-hover">
                                    <thead>
                                        <tr>
                                            <th>Date & Time</th>
                                            <th>Doctor</th>
                                            <th>Status</th>
                                            <th>Action</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {appointments.map((app) => (
                                            <tr key={app.id}>
                                                <td>{new Date(app.appointmentDateTime).toLocaleString()}</td>
                                                <td>Dr. {app.doctorFirstName} {app.doctorLastName}</td>
                                                <td><span className="badge bg-success-subtle text-success border border-success-subtle rounded-pill">Scheduled</span></td>
                                                <td>
                                                    <button className="btn btn-outline-danger btn-sm rounded-3">Cancel</button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        ) : (
                            <div className="text-center py-5">
                                <div className="display-1 opacity-25 mb-3">📅</div>
                                <p className="text-muted">No upcoming appointments found.</p>
                            </div>
                        )}
                    </div>
                </div>

                <div className="col-lg-4">
                    <div className="glass-card p-4 h-100">
                        <h5 className="fw-bold mb-4">Quick Stats</h5>
                        <div className="d-flex align-items-center mb-3">
                            <div className="bg-primary bg-opacity-10 p-3 rounded-3 me-3">🩺</div>
                            <div>
                                <div className="small text-muted">Total Consultations</div>
                                <div className="fw-bold h5 mb-0">{appointments.length}</div>
                            </div>
                        </div>
                        <div className="d-flex align-items-center mb-3">
                            <div className="bg-success bg-opacity-10 p-3 rounded-3 me-3">📄</div>
                            <div>
                                <div className="small text-muted">Medical Records</div>
                                <div className="fw-bold h5 mb-0">3</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PatientDashboard;
