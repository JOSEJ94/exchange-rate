/**
 * API Integration Module
 * Handles fetching exchange rates from external API with fallback mechanism
 */

const api = {
    apiUrl: 'https://cdn.moneyconvert.net/api/latest.json',
    fallbackPath: 'data/fallback-rates.json',
    rates: null,
    lastUpdate: null,
    isOnline: true,

    /**
     * Initialize API module
     * @returns {Promise<Object>} Exchange rates data
     */
    async init() {
        try {
            const data = await this.fetchExchangeRates();
            return data;
        } catch (error) {
            console.error('Failed to initialize API:', error);
            return await this.loadFallbackRates();
        }
    },

    /**
     * Fetch exchange rates from API
     * @returns {Promise<Object>} Exchange rates data
     */
    async fetchExchangeRates() {
        try {
            const response = await fetch(this.apiUrl);
            
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const data = await response.json();
            
            // Validate data structure
            if (!data || !data.rates) {
                throw new Error('Invalid data structure from API');
            }

            // Save successful response for fallback
            await this.saveFallbackRates(data);
            
            // Save to localStorage for quick access
            this.saveToLocalStorage(data);

            this.rates = data.rates;
            this.lastUpdate = data.date || new Date().toISOString();
            this.isOnline = true;

            return {
                rates: this.rates,
                lastUpdate: this.lastUpdate,
                isOnline: true,
                source: 'api'
            };

        } catch (error) {
            console.error('Error fetching from API:', error);
            this.isOnline = false;
            
            // Try to load from localStorage or fallback file
            return await this.loadFallbackRates();
        }
    },

    /**
     * Save rates to localStorage
     * @param {Object} data - Exchange rates data
     */
    saveToLocalStorage(data) {
        try {
            localStorage.setItem('exchangeRates', JSON.stringify(data));
            localStorage.setItem('exchangeRatesTimestamp', new Date().toISOString());
        } catch (error) {
            console.error('Error saving to localStorage:', error);
        }
    },

    /**
     * Load rates from localStorage
     * @returns {Object|null} Exchange rates data or null
     */
    loadFromLocalStorage() {
        try {
            const data = localStorage.getItem('exchangeRates');
            const timestamp = localStorage.getItem('exchangeRatesTimestamp');
            
            if (data && timestamp) {
                const parsedData = JSON.parse(data);
                return {
                    rates: parsedData.rates,
                    lastUpdate: timestamp,
                    isOnline: false,
                    source: 'localStorage'
                };
            }
        } catch (error) {
            console.error('Error loading from localStorage:', error);
        }
        return null;
    },

    /**
     * Save rates to fallback JSON file
     * @param {Object} data - Exchange rates data
     */
    async saveFallbackRates(data) {
        try {
            // In a real scenario, this would need a backend to save the file
            // For now, we just ensure localStorage has the latest data
            this.saveToLocalStorage(data);
        } catch (error) {
            console.error('Error saving fallback rates:', error);
        }
    },

    /**
     * Load rates from fallback sources
     * @returns {Promise<Object>} Exchange rates data
     */
    async loadFallbackRates() {
        // First try localStorage
        const localData = this.loadFromLocalStorage();
        if (localData) {
            this.rates = localData.rates;
            this.lastUpdate = localData.lastUpdate;
            return localData;
        }

        // Then try fallback JSON file
        try {
            const response = await fetch(this.fallbackPath);
            if (response.ok) {
                const data = await response.json();
                this.rates = data.rates;
                this.lastUpdate = data.date || 'Unknown';
                return {
                    rates: this.rates,
                    lastUpdate: this.lastUpdate,
                    isOnline: false,
                    source: 'fallback'
                };
            }
        } catch (error) {
            console.error('Error loading fallback file:', error);
        }

        // Last resort: hardcoded basic rates
        return this.getHardcodedRates();
    },

    /**
     * Get hardcoded rates as last resort
     * @returns {Object} Basic exchange rates
     */
    getHardcodedRates() {
        const hardcodedRates = {
            'USD': 1,
            'EUR': 0.92305,
            'GBP': 0.79123,
            'JPY': 149.82,
            'CAD': 1.3689,
            'AUD': 1.5432,
            'CHF': 0.8891,
            'CNY': 7.2456,
            'MXN': 17.1234,
            'CRC': 510.50
        };

        this.rates = hardcodedRates;
        this.lastUpdate = 'Oct 24, 2023 - 14:20 UTC';

        return {
            rates: hardcodedRates,
            lastUpdate: this.lastUpdate,
            isOnline: false,
            source: 'hardcoded'
        };
    },

    /**
     * Get conversion rate between two currencies
     * @param {string} fromCurrency 
     * @param {string} toCurrency 
     * @returns {number|null} Conversion rate
     */
    getRate(fromCurrency, toCurrency) {
        if (!this.rates) {
            console.error('No rates available');
            return null;
        }

        // If same currency, return 1
        if (fromCurrency === toCurrency) {
            return 1;
        }

        // All rates are relative to USD
        const fromRate = this.rates[fromCurrency];
        const toRate = this.rates[toCurrency];

        if (!fromRate || !toRate) {
            console.error(`Rate not found for ${fromCurrency} or ${toCurrency}`);
            return null;
        }

        // Convert from -> USD -> to
        // If from is USD, just use toRate
        if (fromCurrency === 'USD') {
            return toRate;
        }
        
        // If to is USD, return 1/fromRate
        if (toCurrency === 'USD') {
            return 1 / fromRate;
        }

        // Otherwise convert: (1/fromRate) * toRate
        return toRate / fromRate;
    },

    /**
     * Convert amount from one currency to another
     * @param {number} amount 
     * @param {string} fromCurrency 
     * @param {string} toCurrency 
     * @returns {number|null} Converted amount
     */
    convert(amount, fromCurrency, toCurrency) {
        const rate = this.getRate(fromCurrency, toCurrency);
        if (rate === null) {
            return null;
        }
        return amount * rate;
    },

    /**
     * Refresh rates from API
     * @returns {Promise<Object>} Updated exchange rates data
     */
    async refresh() {
        return await this.fetchExchangeRates();
    }
};

// Make api available globally
window.api = api;
