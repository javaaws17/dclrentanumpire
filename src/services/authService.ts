import axios from 'axios';

const API_URL = 'http://localhost:5000/api/auth/';

export const login = async (username: string, password: string) => {
    const response = await axios.post(`${API_URL}login`, { username, password });
    if (response.data.token) {
        localStorage.setItem('user', JSON.stringify(response.data));
    }
    return response.data;
};

export const logout = () => {
    localStorage.removeItem('user');
};

export const getCurrentUser = () => {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
};