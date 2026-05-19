class Media {
    constructor(data, mediaType = null) {
        this.id = data.id;
        // movie ou tv
        this.type = mediaType || data.media_type || (data.title ? 'movie' : 'tv');
        // "title" pour les films et "name" pour les séries
        this.title = data.title || data.name || 'Sans titre';
        // "release_date" pour les films et "first_air_date" pour les séries
        this.release_date = data.release_date || data.first_air_date || '';
        this.poster_path = data.poster_path || null;
        this.backdrop_path = data.backdrop_path || null;
        this.vote_average = data.vote_average || 0;
        this.overview = data.overview || '';
        this.genre_ids = data.genre_ids || [];
        this.genres = data.genres || [];
        this.runtime = data.runtime || null;
        this.number_of_seasons = data.number_of_seasons || null;
        this.episode_run_time = data.episode_run_time || [];
        this.popularity = data.popularity || 0;
    }

    //URL du poster
    get posterUrl() {
        return Helpers.getImageUrl(this.poster_path, 'poster');
    }

    //URL du backdrop
    get backdropUrl() {
        return Helpers.getImageUrl(this.backdrop_path, 'backdrop');
    }

    //Score
    get scorePercent() {
        return Helpers.getScorePercent(this.vote_average);
    }

    get scoreClass() {
        return Helpers.getScoreClass(this.scorePercent);
    }

    //Date
    get formattedDate() {
        return Helpers.formatDate(this.release_date);
    }

    // La durée
    get formattedRuntime() {
        if (this.type === 'movie') {
            return Helpers.formatRuntime(this.runtime);
        }
        if (this.number_of_seasons) {
            return `${this.number_of_seasons} saison${this.number_of_seasons > 1 ? 's' : ''}`;
        }
        return '';
    }

    // Genres
    get genreText() {
        if (this.genres && this.genres.length > 0) {
            return this.genres.map(g => g.name).join(', ');
        }
        return '';
    }

    //Année de paruttion
    get year() {
        return this.release_date ? new Date(this.release_date).getFullYear() : '';
    }

    // Détail
    get detailUrl() {
        return Helpers.detailUrl(this.id, this.type);
    }

    // date - genres - durée
    get metaLine() {
        const parts = [];
        if (this.formattedDate) parts.push(this.formattedDate);
        if (this.genreText) parts.push(this.genreText);
        if (this.formattedRuntime) parts.push(this.formattedRuntime);
        return parts.join(' - ');
    }

    // localstorage
    toFavoriteData() {
        return {
            id: this.id,
            type: this.type,
            title: this.title,
            poster_path: this.poster_path,
            vote_average: this.vote_average,
            release_date: this.release_date
        };
    }
}
