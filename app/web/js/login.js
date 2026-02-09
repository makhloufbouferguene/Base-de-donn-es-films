document.getElementById('loginForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const message = document.getElementById('message');
    
    try {
        const data = await api.login(email, password);
        if(data.error) throw new Error(data.error);
        
        setToken(data.access_token);
        localStorage.setItem('user', JSON.stringify(data.user));
        window.location.href = '/index.html';
    } catch (error) {
        message.textContent = 'Erreur: ' + error.message;
        message.style.color = 'red';
    }
});