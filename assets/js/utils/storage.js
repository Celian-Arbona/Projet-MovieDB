class StorageManager {
    static FAVORITES_KEY = 'moviebd_favorites';

     // Récupère la liste des favoris
    static getFavorites() {
        try {
            const data = localStorage.getItem(this.FAVORITES_KEY);
            return data ? JSON.parse(data) : [];
        } catch (err) {
            console.warn('Erreur lecture localStorage:', err);
            return [];
        }
    }

    // Sauvegarde la liste des favoris
    static saveFavorites(favorites) {
        try {
            localStorage.setItem(this.FAVORITES_KEY, JSON.stringify(favorites));
        } catch (err) {
            console.warn('Erreur écriture localStorage:', err);
        }
    }

    // Ajoute un média aux favoris
    static addFavorite(media) {
        const favs = this.getFavorites();
        const exists = favs.some(f => f.id === media.id && f.type === media.type);
        if (exists) return false;

        favs.push({
            id: media.id,
            type: media.type,
            title: media.title,
            poster_path: media.poster_path,
            vote_average: media.vote_average,
            release_date: media.release_date
        });
        this.saveFavorites(favs);
        return true;
    }

    // Retire un média des favoris
    static removeFavorite(id, type) {
        const favs = this.getFavorites();
        const filtered = favs.filter(f => !(f.id === id && f.type === type));
        if (filtered.length !== favs.length) {
            this.saveFavorites(filtered);
            return true;
        }
        return false;
    }

    // Vérifie si un média est en favoris
    static isFavorite(id, type) {
        return this.getFavorites().some(f => f.id === id && f.type === type);
    }

    //Supprime tous les favoris
    static clearFavorites() {
        this.saveFavorites([]);
    }

    // Retourne le nombre de favoris
    static count() {
        return this.getFavorites().length;
    }
}
