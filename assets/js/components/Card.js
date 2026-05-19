class Card {
    constructor(media) {
        this.media = media;
    }

    render() {
        const { media } = this;
        const score = media.scorePercent;
        const scoreClass = media.scoreClass;
        const isFav = StorageManager.isFavorite(media.id, media.type);

        return `
            <article class="card reveal" data-id="${media.id}" data-type="${media.type}" data-poster-path="${media.poster_path || ''}" data-release-date="${media.release_date || ''}" data-vote-average="${media.vote_average || 0}">
                <a href="${media.detailUrl}" class="card__poster-wrap" aria-label="Voir ${media.title}">
                    <img 
                        class="card__poster" 
                        src="${media.posterUrl}" 
                        alt="${media.title}"
                        loading="lazy"
                        onerror="this.src='${CONFIG.PLACEHOLDER_IMG}'"
                    >
                    <div class="card__score ${scoreClass}">
                        <span>${score}%</span>
                    </div>
                </a>
                <button 
                    class="card__fav ${isFav ? 'active' : ''}" 
                    data-id="${media.id}" 
                    data-type="${media.type}"
                    aria-label="${isFav ? 'Retirer des favoris' : 'Ajouter aux favoris'}"
                    title="${isFav ? 'Retirer des favoris' : 'Ajouter aux favoris'}"
                >
                    <i class="${isFav ? 'fas' : 'far'} fa-heart"></i>
                </button>
                <div class="card__info">
                    <a href="${media.detailUrl}" class="card__title">${media.title}</a>
                    <p class="card__date">${media.formattedDate}</p>
                </div>
            </article>
        `;
    }

    static renderGrid(items, container, limit = 20) {
        if (!container) return;

        if (!items || items.length === 0) {
            container.innerHTML = '<p class="empty-msg">Aucun résultat trouvé.</p>';
            return;
        }

        const cards = items.slice(0, limit).map(media => {
            const card = new Card(media);
            return card.render();
        }).join('');

        container.innerHTML = cards;

        Card.attachFavEvents(container);
    }

    static attachFavEvents(container) {
        const favBtns = container.querySelectorAll('.card__fav');
        favBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();

                const id = parseInt(btn.dataset.id);
                const type = btn.dataset.type;
                const card = btn.closest('.card');

                if (StorageManager.isFavorite(id, type)) {
                    StorageManager.removeFavorite(id, type);
                    btn.classList.remove('active');
                    btn.querySelector('i').className = 'far fa-heart';
                    btn.title = 'Ajouter aux favoris';
                } else {
                    const title = card.querySelector('.card__title')?.textContent || '';
                    const poster_path = card.dataset.posterPath || null;
                    const release_date = card.dataset.releaseDate || '';
                    const vote_average = parseFloat(card.dataset.voteAverage || '0');

                    StorageManager.addFavorite({
                        id,
                        type,
                        title,
                        poster_path,
                        vote_average,
                        release_date
                    });
                    btn.classList.add('active');
                    btn.querySelector('i').className = 'fas fa-heart';
                    btn.title = 'Retirer des favoris';
                }

                FavoritesManager.updateCount();
                FavoritesManager.renderFavorites();
            });
        });
    }
}
