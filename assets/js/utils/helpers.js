class Helpers {
    static getImageUrl(path, size = 'poster') {
        if (!path) {
            return size === 'profile' ? CONFIG.PLACEHOLDER_PROFILE : CONFIG.PLACEHOLDER_IMG;
        }
        return `${CONFIG.IMG_BASE}${CONFIG.IMG_SIZES[size]}${path}`;
    }

    //Formate une date au bon format (francais) pour nous
    static formatDate(dateStr) {
        if (!dateStr) return 'Date inconnue';
        try {
            const date = new Date(dateStr);
            return date.toLocaleDateString('fr-FR', {
                day: 'numeric',
                month: 'short',
                year: 'numeric'
            });
        } catch {
            return dateStr;
        }
    }

    //Formate la durée en heures et minutes
    static formatRuntime(minutes) {
        if (!minutes) return '';
        const h = Math.floor(minutes / 60);
        const m = minutes % 60;
        return h > 0 ? `${h}h ${m}m` : `${m}m`;
    }

    //Retourne le pourcentage de note arrondi à l'unité
    static getScorePercent(vote) {
        return Math.round((vote || 0) * 10);
    }

    static getScoreClass(percent) {
        if (percent >= 70) return 'card__score--high';
        if (percent >= 40) return 'card__score--mid';
        return 'card__score--low';
    }

   static getScoreColor(percent) {
        if (percent >= 70) return '#21d07a';
        if (percent >= 40) return '#d2d531';
        return '#db2360';
    }

    static debounce(fn, delay = 400) {
        let timer;
        return function (...args) {
            clearTimeout(timer);
            timer = setTimeout(() => fn.apply(this, args), delay);
        };
    }

    // Réduit un texte à la longueur souhaitée et ajoute des points de suspension
    static truncate(text, max = 200) {
        if (!text || text.length <= max) return text || '';
        return text.substring(0, max).trim() + '…';
    }

    //Génère l'URL de la page de détail selon le type (movie ou tv)
    static detailUrl(id, type) {
        return `./focus.html?id=${id}&type=${type}`;
    }
}
