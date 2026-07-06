import axios from 'axios';

const API_URL = 'http://localhost:8080';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add a request interceptor to include the JWT token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('jwt_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export const authService = {
  login: async (credentials) => {
    const response = await api.post('/users/signin', credentials);
    if (response.data.jwt) {
      localStorage.setItem('jwt_token', response.data.jwt);
      // We might want to decode the token to get the role, 
      // or the backend could return the role in the response.
      // For now, let's assume we decode it or have another call.
    }
    return response.data;
  },
  
  registerPatient: async (patientData) => {
    const response = await api.post('/patients/signup', patientData);
    return response.data;
  },
  
  registerDoctor: async (doctorData) => {
    const response = await api.post('/doctors/signup', doctorData);
    return response.data;
  },

  logout: () => {
    localStorage.removeItem('jwt_token');
    localStorage.removeItem('user_role');
    localStorage.removeItem('user_id');
  }
};

export const patientService = {
  getUpcomingAppointments: async (patientId) => {
    const response = await api.get(`/patients/${patientId}/appointments/upcoming`);
    return response.data;
  },
  
  bookAppointment: async (patientId, appointmentData) => {
    const response = await api.post(`/patients/${patientId}/appointments`, appointmentData);
    return response.data;
  }
};

export const doctorService = {
  getUpcomingAppointments: async (doctorId) => {
    const response = await api.get(`/doctors/${doctorId}/appointments/upcoming`);
    return response.data;
  }
};

export default api;
