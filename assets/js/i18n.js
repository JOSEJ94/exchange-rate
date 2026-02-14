/**
 * Internationalization Module
 * Handles language switching between Spanish and English
 */

const i18n = {
    currentLang: 'es',
    
    translations: {
        es: {
            title: 'Live Exchange',
            lastUpdate: 'Última actualización:',
            youSend: 'TÚ ENVÍAS',
            theyReceive: 'ELLOS RECIBEN',
            autoConversion: 'Conversión automática habilitada',
            liveMarket: 'Precios de mercado en vivo',
            loading: 'Cargando tasas de cambio...',
            rate: 'Tasa',
            statusOnline: 'Conectado - Tasas actualizadas',
            statusOffline: 'Sin conexión - Usando tasas guardadas',
            statusError: 'Error al cargar tasas - Usando datos de respaldo',
            errorFetching: 'No se pudieron obtener las tasas de cambio',
            usingFallback: 'Usando tasas de cambio guardadas'
        },
        en: {
            title: 'Live Exchange',
            lastUpdate: 'Last updated:',
            youSend: 'YOU SEND',
            theyReceive: 'THEY RECEIVE',
            autoConversion: 'Automatic conversion enabled',
            liveMarket: 'Live market prices',
            loading: 'Loading exchange rates...',
            rate: 'Rate',
            statusOnline: 'Online - Rates updated',
            statusOffline: 'Offline - Using cached rates',
            statusError: 'Error loading rates - Using fallback data',
            errorFetching: 'Could not fetch exchange rates',
            usingFallback: 'Using cached exchange rates'
        }
    },

    /**
     * Initialize i18n module
     */
    init() {
        // Load saved language preference or use default (Spanish)
        const savedLang = localStorage.getItem('preferredLanguage') || 'es';
        this.setLanguage(savedLang);

        // Set up language toggle button
        const langToggle = document.getElementById('langToggle');
        if (langToggle) {
            langToggle.addEventListener('click', () => this.toggleLanguage());
        }
    },

    /**
     * Set current language and update UI
     * @param {string} lang - Language code ('es' or 'en')
     */
    setLanguage(lang) {
        if (!this.translations[lang]) {
            console.error(`Language '${lang}' not supported`);
            return;
        }

        this.currentLang = lang;
        localStorage.setItem('preferredLanguage', lang);
        this.updateUI();
        this.updateLangToggleButton();
    },

    /**
     * Toggle between Spanish and English
     */
    toggleLanguage() {
        const newLang = this.currentLang === 'es' ? 'en' : 'es';
        this.setLanguage(newLang);
    },

    /**
     * Update all translatable UI elements
     */
    updateUI() {
        const elements = document.querySelectorAll('[data-i18n]');
        elements.forEach(element => {
            const key = element.getAttribute('data-i18n');
            const translation = this.get(key);
            if (translation) {
                element.textContent = translation;
            }
        });

        // Update HTML lang attribute
        document.documentElement.lang = this.currentLang;
    },

    /**
     * Update language toggle button text
     */
    updateLangToggleButton() {
        const langToggle = document.getElementById('langToggle');
        if (langToggle) {
            const langCurrent = langToggle.querySelector('.lang-current');
            if (langCurrent) {
                langCurrent.textContent = this.currentLang.toUpperCase();
            }
        }
    },

    /**
     * Get translation for a key
     * @param {string} key - Translation key
     * @returns {string} Translated text
     */
    get(key) {
        return this.translations[this.currentLang][key] || key;
    },

    /**
     * Format rate display text
     * @param {string} fromCurrency 
     * @param {string} toCurrency 
     * @param {number} rate 
     * @returns {string} Formatted rate text
     */
    formatRate(fromCurrency, toCurrency, rate) {
        return `${this.get('rate')}: 1 ${fromCurrency} = ${rate} ${toCurrency}`;
    }
};

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => i18n.init());
} else {
    i18n.init();
}
