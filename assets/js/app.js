document.addEventListener('DOMContentLoaded', () => {
    // Vérification de la clé API
    if (CONFIG.API_KEY === 'VOTRE_CLE_API_TMDB') {
        document.querySelector('.main').innerHTML = `
            <div style="text-align:center; padding: 4rem 2rem;">
                <i class="fas fa-key" style="font-size: 3rem; color: #032541; margin-bottom: 1rem; display:block;"></i>
                <h2 style="margin-bottom: 1rem;">Clé API manquante</h2>
                <p style="color: #666; max-width: 500px; margin: 0 auto; line-height: 1.7;">
                    Rendez-vous sur
                    <a href="https://www.themoviedb.org/settings/api" target="_blank" style="color: #01b4e4;">themoviedb.org</a>.
                </p>
            </div>
        `;
        return;
    }

    // Instanciation de l'API et de la page
    const api = new TmdbApi();
    const page = new HomePage(api);
    page.init();
});
