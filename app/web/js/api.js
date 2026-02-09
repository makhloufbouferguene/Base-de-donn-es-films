const API_URL = 'http://localhost:5000/api';
function getToken() { return localStorage.getItem('token'); }
function setToken(token) { localStorage.setItem('token', token); }
function removeToken() { localStorage.removeItem('token'); }
function isAuthenticated() { return getToken() !== null; }

async function apiCall(endpoint, options = {}) {
    const token = getToken();
    const headers = { 'Content-Type': 'application/json', ...options.headers };
    if (token && !options.skipAuth) { headers['Authorization'] = `Bearer ${token}`; }
    
    const response = await fetch(`${API_URL}${endpoint}`, { ...options, headers });
    if (response.status === 401) { removeToken(); window.location.href = '/login.html'; return; }
    return response.json();
}

const api = {
    login: (email, mdp) => apiCall('/login', {
        method: 'POST',
        body: JSON.stringify({ email, mdp }),
        skipAuth: true
    }),
    getFilms: () => apiCall('/films')
};