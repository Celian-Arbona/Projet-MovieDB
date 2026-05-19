class TrailerModal {
    constructor() {
        this.modal = document.getElementById('trailerModal');
        this.videoContainer = document.getElementById('modalVideo');
        this.closeBtn = document.getElementById('modalClose');
        this.backdrop = this.modal ? this.modal.querySelector('.modal__backdrop') : null;

        if (this.modal) {
            this._init();
        }
    }

    _init() {
        if (this.closeBtn) {
            this.closeBtn.addEventListener('click', () => this.close());
        }
        if (this.backdrop) {
            this.backdrop.addEventListener('click', () => this.close());
        }

        // Fermeture avec la touche Echap
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && this.modal.classList.contains('open')) {
                this.close();
            }
        });
    }

    // Ouvre avecune vidéo YouTube
    open(embedUrl) {
        if (!this.modal || !this.videoContainer) return;

        this.videoContainer.innerHTML = `
            <iframe 
                src="${embedUrl}" 
                title="Bande-annonce"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                allowfullscreen
            ></iframe>
        `;

        this.modal.classList.add('open');
        document.body.style.overflow = 'hidden';
    }

    // Ferme
    close() {
        if (!this.modal) return;

        this.modal.classList.remove('open');
        document.body.style.overflow = '';
        if (this.videoContainer) {
            this.videoContainer.innerHTML = '';
        }
    }
}
