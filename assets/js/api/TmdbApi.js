class TmdbApi {
    constructor(apiKey = CONFIG.API_KEY, baseUrl = CONFIG.BASE_URL, lang = CONFIG.LANG) {
        this.apiKey = apiKey;
        this.baseUrl = baseUrl;
        this.lang = lang;
    }

    // GET de l'API TMDB puis affiche si erreur
    async _fetch(endpoint, params = {}) {
        const url = new URL(`${this.baseUrl}${endpoint}`);
        url.searchParams.set('api_key', this.apiKey);
        url.searchParams.set('language', this.lang);

        // Ajouter les paramètres supplémentaires
        Object.entries(params).forEach(([key, value]) => {
            if (value !== undefined && value !== null) {
                url.searchParams.set(key, value);
            }
        });

        try {
            const response = await fetch(url.toString());
            if (!response.ok) {
                throw new Error(`Erreur API TMDB: ${response.status} ${response.statusText}`);
            }
            return await response.json();
        } catch (error) {
            console.error(`Erreur lors de l'appel à ${endpoint}:`, error);
            throw error;
        }
    }

    // Tendances
    async getTrending(period = 'day') {
        const data = await this._fetch(`/trending/all/${period}`);
        return data.results.map(item => new Media(item));
    }

    // Films
    async getMovies(category = 'popular', page = 1) {
        const data = await this._fetch(`/movie/${category}`, { page });
        return data.results.map(item => new Media(item, 'movie'));
    }

    // Détails d'un film
    async getMovieDetails(id) {
        const data = await this._fetch(`/movie/${id}`);
        return new Media(data, 'movie');
    }

    // Séries
    async getSeries(category = 'popular', page = 1) {
        const data = await this._fetch(`/tv/${category}`, { page });
        return data.results.map(item => new Media(item, 'tv'));
    }

    // Détails d'une série
    async getSeriesDetails(id) {
        const data = await this._fetch(`/tv/${id}`);
        return new Media(data, 'tv');
    }

    // Pop
    async getPopular(type = 'movie') {
        const data = await this._fetch(`/${type}/popular`);
        return data.results.map(item => new Media(item, type));
    }

    async getDetails(id, type) {
        if (type === 'movie') return this.getMovieDetails(id);
        return this.getSeriesDetails(id);
    }

    // Casting
    async getCredits(id, type, limit = 8) {
        const data = await this._fetch(`/${type}/${id}/credits`);
        return (data.cast || []).slice(0, limit).map(actor => ({
            id: actor.id,
            name: actor.name,
            character: actor.character,
            profile_path: actor.profile_path,
            profileUrl: Helpers.getImageUrl(actor.profile_path, 'profile')
        }));
    }

    // Bande-annonce
    async getTrailer(id, type) {
        const data = await this._fetch(`/${type}/${id}/videos`);
        const videos = data.results || [];

        // Chercher d'abord un trailer FR, sinon EN
        const trailer = videos.find(v => v.type === 'Trailer' && v.site === 'YouTube')
            || videos.find(v => v.site === 'YouTube');

        return trailer ? {
            key: trailer.key,
            name: trailer.name,
            url: `https://www.youtube.com/embed/${trailer.key}?autoplay=1&rel=0`
        } : null;
    }

    // pour la recherche
    async search(query, page = 1) {
        if (!query || query.trim().length < 2) return [];
        const data = await this._fetch('/search/multi', { query: query.trim(), page });
        return data.results
            .filter(item => item.media_type === 'movie' || item.media_type === 'tv')
            .map(item => new Media(item));
    }

    // Recommandations
    async getRecommendations(id, type) {
        const data = await this._fetch(`/${type}/${id}/recommendations`);
        return data.results.slice(0, 8).map(item => new Media(item, type));
    }
}
