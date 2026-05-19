class ScrollReveal {
    constructor(selector = '.reveal', options = {}) {
        this.selector = selector;
        this.options = {
            root: null,
            rootMargin: '0px 0px -50px 0px',
            threshold: 0.1,
            ...options
        };
        this.observer = null;
        this._init();
    }

    // Crée l'observer et check les éléments existants
    _init() {
        if (!('IntersectionObserver' in window)) {
            document.querySelectorAll(this.selector).forEach(el => {
                el.classList.add('revealed');
            });
            return;
        }

        this.observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('revealed');
                    this.observer.unobserve(entry.target);
                }
            });
        }, this.options);

        this.observe();
    }

    //Observe tous les éléments correspondant au sélecteur
    observe() {
        if (!this.observer) return;
        document.querySelectorAll(this.selector).forEach(el => {
            if (!el.classList.contains('revealed')) {
                this.observer.observe(el);
            }
        });
    }

    // Recheck après un chargement
    refresh() {
        // Petit délai pour laissers'actualiser
        requestAnimationFrame(() => this.observe());
    }
}
