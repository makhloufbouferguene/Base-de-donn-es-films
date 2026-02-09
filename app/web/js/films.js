function displayUserNav() {
    const userNav = document.getElementById('userNav');
    if (isAuthenticated()) {
        const user = JSON.parse(localStorage.getItem('user'));
        userNav.innerHTML = `<span>Bonjour ${user.prenom}</span> <button onclick="logout()">Déconnexion</button>`;
    } else {
        userNav.innerHTML = '<a href="/login.html">Connexion</a>';
    }
}
function logout() {
    removeToken();
    localStorage.removeItem('user');
    location.reload();
}
async function loadFilms() {
    try {
        const films = await api.getFilms();
        const container = document.getElementById('films');
        container.innerHTML = films.map(film => `
            <div class="film-card">
                <h3>${film.titre}</h3>
                <p><strong>Année:</strong> ${film.annee}</p>
                <p><strong>Genre:</strong> ${film.genre || 'Inconnu'}</p>
                <p><strong>Réalisateur:</strong> ${film.realisateur_prenom} ${film.realisateur_nom}</p>
            </div>
        `).join('');
    } catch (error) { console.error('Erreur chargement films:', error); }
}
displayUserNav();
loadFilms();