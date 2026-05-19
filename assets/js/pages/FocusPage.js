class FocusPage {
    constructor(api) {
        this.api = api;
        this.trailerModal = new TrailerModal();
        this.media = null;
        this.trailer = null;
    }

    async init() {
        this._initNavbar();
        FavoritesManager.updateCount();

        const params = new URLSearchParams(window.location.search);
        const id = parseInt(params.get('id'));
        const type = params.get('type') || 'movie';

        if (!id) {
            this._showError('Aucun identifiant fourni.');
            return;
        }

        // Charger les détails et le reste du contenu
        try {
            this.media = await this.api.getDetails(id, type);
            this._renderDetails();

            await this._loadCasting(id, type);

            await this._loadTrailer(id, type);

            await this._loadRecommendations(id, type);

            document.title = `${this.media.title} — CinéVerse`;

        } catch (error) {
            console.error('Erreur chargement détail:', error);
            this._showError('Impossible de charger les détails. Vérifiez votre clé API.');
        }
    }


    _initNavbar() {
        const burger = document.getElementById('burgerBtn');
        const mobileMenu = document.getElementById('mobileMenu');
        const navbar = document.getElementById('navbar');

        if (burger && mobileMenu) {
            burger.addEventListener('click', () => {
                mobileMenu.classList.toggle('open');
            });
            mobileMenu.querySelectorAll('a').forEach(link => {
                link.addEventListener('click', () => mobileMenu.classList.remove('open'));
            });
        }

        if (navbar) {
            window.addEventListener('scroll', () => {
                navbar.classList.toggle('scrolled', window.scrollY > 50);
            });
        }
    }

    _renderDetails() {
        const media = this.media;

        // Backdrop
        const backdrop = document.getElementById('detailBackdrop');
        if (backdrop && media.backdrop_path) {
            backdrop.style.backgroundImage = `url(${media.backdropUrl})`;
        }

        // Poster
        const poster = document.getElementById('detailPoster');
        if (poster) {
            poster.src = media.posterUrl;
            poster.alt = media.title;
            poster.onerror = function () {
                this.src = CONFIG.PLACEHOLDER_IMG;
            };
        }

        // Score avec une très légère animation pour le style
        const scorePercent = media.scorePercent;
        const scoreRing = document.getElementById('scoreRing');
        const scoreText = document.getElementById('scoreText');
        if (scoreRing) {
            scoreRing.style.stroke = Helpers.getScoreColor(scorePercent);
            setTimeout(() => {
                scoreRing.setAttribute('stroke-dasharray', `${scorePercent}, 100`);
            }, 300);
        }
        if (scoreText) {
            scoreText.textContent = `${scorePercent}%`;
        }

        // Titre avec année
        const titleEl = document.getElementById('detailTitle');
        if (titleEl) {
            titleEl.textContent = `${media.title} (${media.year})`;
        }

        // date - genres - durée
        const metaEl = document.getElementById('detailMeta');
        if (metaEl) {
            metaEl.textContent = media.metaLine;
        }

        // Synopsis
        const synopsisEl = document.getElementById('detailSynopsis');
        if (synopsisEl) {
            synopsisEl.textContent = media.overview || 'Aucun synopsis disponible.';
        }

        // Bouton favori
        this._initFavoriteButton();

        // Afficher les actions
        const actionsEl = document.getElementById('detailActions');
        if (actionsEl) actionsEl.style.display = 'flex';
    }

    _initFavoriteButton() {
        const btn = document.getElementById('favDetailBtn');
        if (!btn || !this.media) return;

        const isFav = StorageManager.isFavorite(this.media.id, this.media.type);
        this._updateFavButton(btn, isFav);

        btn.addEventListener('click', () => {
            const currentlyFav = StorageManager.isFavorite(this.media.id, this.media.type);
            if (currentlyFav) {
                StorageManager.removeFavorite(this.media.id, this.media.type);
                this._updateFavButton(btn, false);
            } else {
                StorageManager.addFavorite(this.media.toFavoriteData());
                this._updateFavButton(btn, true);
            }
            FavoritesManager.updateCount();
        });
    }

    _updateFavButton(btn, isFav) {
        const icon = btn.querySelector('i');
        if (isFav) {
            icon.className = 'fas fa-heart';
            btn.innerHTML = '<i class="fas fa-heart"></i> Retirer des favoris';
        } else {
            icon.className = 'far fa-heart';
            btn.innerHTML = '<i class="far fa-heart"></i> Ajouter aux favoris';
        }
    }

    // Charge et affiche le casting max 8 compères
    async _loadCasting(id, type) {
        const grid = document.getElementById('castingGrid');
        if (!grid) return;

        try {
            const cast = await this.api.getCredits(id, type, 8);

            if (cast.length === 0) {
                grid.innerHTML = '<p class="empty-msg">Aucune information de casting disponible.</p>';
                return;
            }

            grid.innerHTML = cast.map(actor => `
                <div class="cast-card">
                    <div class="cast-card__img-wrap">
                        <img 
                            class="cast-card__img" 
                            src="${actor.profileUrl}" 
                            alt="${actor.name}"
                            loading="lazy"
                            onerror="this.src='${CONFIG.PLACEHOLDER_PROFILE}'"
                        >
                    </div>
                    <p class="cast-card__name">${actor.name}</p>
                    <p class="cast-card__role">${actor.character || 'Rôle inconnu'}</p>
                </div>
            `).join('');

        } catch (error) {
            grid.innerHTML = '<p class="error-msg">Erreur lors du chargement du casting.</p>';
        }
    }

 
    // Initialisation badne-annonce
    async _loadTrailer(id, type) {
        const btn = document.getElementById('trailerBtn');
        if (!btn) return;

        try {
            this.trailer = await this.api.getTrailer(id, type);

            if (!this.trailer) {
                btn.disabled = true;
                btn.innerHTML = '<i class="fas fa-video-slash"></i> Pas de bande-annonce';
                btn.style.opacity = '0.5';
                return;
            }

            btn.addEventListener('click', () => {
                this.trailerModal.open(this.trailer.url);
            });

        } catch (error) {
            btn.disabled = true;
            btn.innerHTML = '<i class="fas fa-video-slash"></i> Indisponible';
            btn.style.opacity = '0.5';
        }
    }

    // recom
    async _loadRecommendations(id, type) {
        const section = document.getElementById('recoSection');
        const grid = document.getElementById('recoGrid');
        if (!section || !grid) return;

        try {
            const results = await this.api.getRecommendations(id, type);
            if (results.length > 0) {
                section.style.display = 'block';
                Card.renderGrid(results, grid, 8);
            }
        } catch (error) {
            // Pas grave on cache la section
        }
    }

    // Si erreur
    _showError(message) {
        const hero = document.getElementById('detailHero');
        if (hero) {
            hero.innerHTML = `
                <div style="padding: 4rem 2rem; text-align: center; color: white; width: 100%; position: relative; z-index: 2;">
                    <i class="fas fa-exclamation-triangle" style="font-size: 3rem; margin-bottom: 1rem; display:block;"></i>
                    <h2>${message}</h2>
                    <p style="margin-top: 1rem; opacity: 0.7;">
                        <a href="./index.html" style="color: #01b4e4; text-decoration: underline;">Retourner à l'accueil</a>
                    </p>
                </div>
            `;
        }
    }
}
