import api from './api';

// Login - Check credentials against backend
export const login = (credentials) => api.post('/auth/login', credentials);

// Register - Store user data in database
export const register = async (data) => {
  try {
    return await api.post('/auth/register', data);
  } catch (err) {
    throw err;
  }
};

// Logout
export const logout = () => api.post('/auth/logout');

// Login user function for modal-based authentication
export const loginUser = async (email, password) => {
  try {
    const { data } = await api.post('/auth/login', { email, password });
    // Store token and user info in localStorage for session management
    localStorage.setItem('token', data.token);
    localStorage.setItem('user', JSON.stringify(data.user));
    return data.user;
  } catch (err) {
    throw new Error(err.response?.data?.message || 'Login failed');
  }
};

// Register user function for modal-based authentication
export const registerUser = async (name, email, password) => {
  try {
    const { data } = await api.post('/auth/register', { name, email, password });
    // Store user info in localStorage for session management
    localStorage.setItem('user', JSON.stringify(data.user));
    return data.user;
  } catch (err) {
    throw new Error(err.response?.data?.message || 'Registration failed');
  }
};