document.addEventListener('DOMContentLoaded', () => {
    // Vérification de la clé API
    if (CONFIG.API_KEY === 'VOTRE_CLE_API_TMDB') {
        document.querySelector('.main--detail').innerHTML = `
            <div style="text-align:center; padding: 4rem 2rem;">
                <i class="fas fa-key" style="font-size: 3rem; color: #032541; margin-bottom: 1rem; display:block;"></i>
                <h2 style="margin-bottom: 1rem;">Clé API manquante</h2>
                <p style="color: #666;">
                    Configurez votre clé dans <code>assets/js/utils/config.js</code>
                </p>
            </div>
        `;
        return;
    }

    const api = new TmdbApi();
    const page = new FocusPage(api);
    page.init();
});
