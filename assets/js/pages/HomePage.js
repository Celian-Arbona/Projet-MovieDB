class HomePage {
    constructor(api) {
        this.api = api;
        this.scrollReveal = new ScrollReveal();
        this.trailerModal = new TrailerModal();
    }

    // Initialisation de la page
    async init() {
        new SearchBar(this.api);

        FavoritesManager.init();

        this._initNavbar();

        this._initTrendSection();
        this._initSeriesSection();
        this._initMovieSection();
        this._initPopularSection();
    }

    // ==================== NAVBAR ====================

    //Gère le "bargerburger" menu et le scroll
    _initNavbar() {
        const burger = document.getElementById('burgerBtn');
        const mobileMenu = document.getElementById('mobileMenu');
        const navbar = document.getElementById('navbar');

        if (burger && mobileMenu) {
            burger.addEventListener('click', () => {
                mobileMenu.classList.toggle('open');
            });

            // Fermer le menu au clic sur un lien
            mobileMenu.querySelectorAll('a').forEach(link => {
                link.addEventListener('click', () => {
                    mobileMenu.classList.remove('open');
                });
            });
        }

        if (navbar) {
            window.addEventListener('scroll', () => {
                navbar.classList.toggle('scrolled', window.scrollY > 50);
            });
        }
        const navLinks = document.querySelectorAll('.navbar__link');

        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navLinks.forEach(item => item.classList.remove('active'));
                link.classList.add('active');
            });
        });
    }

    async _loadHero() {
        try {
            const trending = await this.api.getTrending('day');
            if (trending.length > 0) {
                const hero = trending.find(m => m.backdrop_path) || trending[0];
                const backdropEl = document.getElementById('heroBackdrop');
                if (backdropEl && hero.backdrop_path) {
                    backdropEl.style.backgroundImage = `url(${hero.backdropUrl})`;
                }
            }
        } catch (error) {
            console.warn('Impossible de charger le hero:', error);
        }
    }

    _initTrendSection() {
        const gridId = 'trendGrid';

        this._loadTrending('day', gridId);

        new FilterBar('trendFilters', (period) => {
            this._loadTrending(period, gridId);
        });
    }

    async _loadTrending(period, gridId) {
        const grid = document.getElementById(gridId);
        if (!grid) return;

        grid.innerHTML = '<div class="loader"><div class="spinner"></div></div>';

        try {
            const results = await this.api.getTrending(period);
            Card.renderGrid(results, grid, 8);
            this.scrollReveal.refresh();
        } catch (error) {
            grid.innerHTML = '<p class="error-msg">Erreur lors du chargement des tendances.</p>';
        }
    }


    _initSeriesSection() {
        const gridId = 'seriesGrid';
        this._loadSeries('top_rated', gridId);

        new FilterBar('seriesFilters', (category) => {
            this._loadSeries(category, gridId);
        });
    }

    async _loadSeries(category, gridId) {
        const grid = document.getElementById(gridId);
        if (!grid) return;

        grid.innerHTML = '<div class="loader"><div class="spinner"></div></div>';

        try {
            const results = await this.api.getSeries(category);
            Card.renderGrid(results, grid, 8);
            this.scrollReveal.refresh();
        } catch (error) {
            grid.innerHTML = '<p class="error-msg">Erreur lors du chargement des séries.</p>';
        }
    }


    _initMovieSection() {
        const gridId = 'movieGrid';
        this._loadMovies('popular', gridId);

        new FilterBar('movieFilters', (category) => {
            this._loadMovies(category, gridId);
        });
    }

    async _loadMovies(category, gridId) {
        const grid = document.getElementById(gridId);
        if (!grid) return;

        grid.innerHTML = '<div class="loader"><div class="spinner"></div></div>';

        try {
            const results = await this.api.getMovies(category);
            Card.renderGrid(results, grid, 8);
            this.scrollReveal.refresh();
        } catch (error) {
            grid.innerHTML = '<p class="error-msg">Erreur lors du chargement des films.</p>';
        }
    }


    _initPopularSection() {
        const gridId = 'popularGrid';
        this._loadPopular('movie', gridId);

        new FilterBar('popularFilters', (type) => {
            this._loadPopular(type, gridId);
        });
    }

    async _loadPopular(type, gridId) {
        const grid = document.getElementById(gridId);
        if (!grid) return;

        grid.innerHTML = '<div class="loader"><div class="spinner"></div></div>';

        try {
            const results = await this.api.getPopular(type);
            Card.renderGrid(results, grid, 8);
            this.scrollReveal.refresh();
        } catch (error) {
            grid.innerHTML = '<p class="error-msg">Erreur lors du chargement.</p>';
        }
    }
}
