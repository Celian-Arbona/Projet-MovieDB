class FavoritesManager {
    // Met à jour le compteur de favoris dans la navbar
    static updateCount() {
        const countEl = document.getElementById('favoritesCount');
        if (countEl) {
            const count = StorageManager.count();
            countEl.textContent = count;
            countEl.style.display = count > 0 ? 'flex' : 'none';
        }
    }

    //Rendu de la section favoris sur la page d'accueil
    static renderFavorites() {
        const grid = document.getElementById('favoritesGrid');
        const emptyMsg = document.getElementById('emptyFav');
        const clearBtn = document.getElementById('clearFavBtn');

        if (!grid) return;

        const favorites = StorageManager.getFavorites();

        if (favorites.length === 0) {
            grid.innerHTML = '';
            if (emptyMsg) {
                grid.appendChild(emptyMsg);
                emptyMsg.style.display = 'block';
            }
            if (clearBtn) clearBtn.style.display = 'none';
            return;
        }

        if (emptyMsg) emptyMsg.style.display = 'none';
        if (clearBtn) clearBtn.style.display = 'inline-flex';

        // Construit les cartes depuis le localstorage
        const medias = favorites.map(fav => new Media(fav, fav.type));
        Card.renderGrid(medias, grid, 20);

        grid.querySelectorAll('.reveal').forEach(card => {
            card.classList.add('revealed');
        });
    }

    static init() {
        this.updateCount();

        const clearBtn = document.getElementById('clearFavBtn');
        if (clearBtn) {
            clearBtn.addEventListener('click', () => {
                if (confirm('Supprimer tous les favoris ?')) {
                    StorageManager.clearFavorites();
                    this.updateCount();
                    this.renderFavorites();
                }
            });
        }

        this.renderFavorites();
    }
}
