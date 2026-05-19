class SearchBar {
    constructor(api) {
        this.api = api;
        this.input = document.getElementById('searchInput');
        this.resultsEl = document.getElementById('searchResults');
        this.searchBtn = document.getElementById('searchBtn');

        if (this.input) {
            this._init();
        }
    }

    // Initialisation des eventlistener
    _init() {
        // Recherche avec debounce à la saisie
        const debouncedSearch = Helpers.debounce((query) => this._performSearch(query), 400);

        this.input.addEventListener('input', () => {
            const query = this.input.value.trim();
            if (query.length < 2) {
                this._hideResults();
                return;
            }
            debouncedSearch(query);
        });

        if (this.searchBtn) {
            this.searchBtn.addEventListener('click', () => {
                const query = this.input.value.trim();
                if (query.length >= 2) {
                    this._performSearch(query);
                }
            });
        }

        this.input.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                const query = this.input.value.trim();
                if (query.length >= 2) {
                    this._performSearch(query);
                }
            }
        });

        document.addEventListener('click', (e) => {
            if (!e.target.closest('.hero__search') && !e.target.closest('.search-results')) {
                this._hideResults();
            }
        });
    }

    async _performSearch(query) {
        try {
            const results = await this.api.search(query);
            this._displayResults(results);
        } catch (error) {
            this._showError();
        }
    }

    _displayResults(results) {
        if (!this.resultsEl) return;

        if (results.length === 0) {
            this.resultsEl.innerHTML = '<p class="search-empty">Aucun résultat trouvé.</p>';
            this._showResults();
            return;
        }

        const html = results.slice(0, 10).map(media => `
            <a href="${media.detailUrl}" class="search-item">
                <img 
                    src="${Helpers.getImageUrl(media.poster_path, 'thumbnail')}" 
                    alt="${media.title}"
                    loading="lazy"
                    onerror="this.src='${CONFIG.PLACEHOLDER_IMG}'"
                >
                <div class="search-item__info">
                    <p class="search-item__title">${media.title}</p>
                    <p class="search-item__meta">
                        ${media.type === 'movie' ? 'Film' : 'Série'} 
                        ${media.year ? `• ${media.year}` : ''}
                        ${media.scorePercent ? `• ${media.scorePercent}%` : ''}
                    </p>
                </div>
            </a>
        `).join('');

        this.resultsEl.innerHTML = html;
        this._showResults();
    }

    // Affiche
    _showResults() {
        if (this.resultsEl) {
            this.resultsEl.classList.add('open');
        }
    }

    // Cache
    _hideResults() {
        if (this.resultsEl) {
            this.resultsEl.classList.remove('open');
        }
    }

    // Erreur s'il y a
    _showError() {
        if (this.resultsEl) {
            this.resultsEl.innerHTML = '<p class="search-empty">Erreur lors de la recherche.</p>';
            this._showResults();
        }
    }
}
