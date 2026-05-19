class FilterBar {
    constructor(containerId, onChange) {
        this.container = document.getElementById(containerId);
        this.onChange = onChange;

        if (this.container) {
            this._init();
        }
    }

    _init() {
        const buttons = this.container.querySelectorAll('.filter-btn');

        buttons.forEach(btn => {
            btn.addEventListener('click', () => {
                buttons.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

                const value = btn.dataset.value || btn.dataset.period || btn.dataset.category || btn.dataset.type;

                if (this.onChange) {
                    this.onChange(value);
                }
            });
        });
    }

    getActiveValue() {
        if (!this.container) return null;
        const active = this.container.querySelector('.filter-btn.active');
        return active ? (active.dataset.value || active.dataset.period || active.dataset.category || active.dataset.type) : null;
    }
}
