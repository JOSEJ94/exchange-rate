/**
 * Main Application Module
 * Handles UI interactions and orchestrates currency conversion
 */

const app = {
    // DOM elements
    elements: {
        amountFrom: null,
        amountTo: null,
        currencyFrom: null,
        currencyTo: null,
        flagFrom: null,
        flagTo: null,
        codeFrom: null,
        codeTo: null,
        swapBtn: null,
        rateDisplay: null,
        lastUpdateTime: null,
        statusMessage: null,
        loadingOverlay: null
    },

    /**
     * Initialize application
     */
    async init() {
        // Cache DOM elements
        this.cacheElements();

        // Show loading state
        this.showLoading();

        // Initialize API and get rates
        try {
            const data = await api.init();
            this.handleRatesLoaded(data);
        } catch (error) {
            console.error('Failed to load rates:', error);
            this.showError(i18n.get('errorFetching'));
        }

        // Set up event listeners
        this.setupEventListeners();

        // Perform initial conversion
        this.updateConversion();

        // Hide loading state
        this.hideLoading();

        // Update currency flags
        this.updateCurrencyDisplay();
    },

    /**
     * Cache DOM element references
     */
    cacheElements() {
        this.elements.amountFrom = document.getElementById('amountFrom');
        this.elements.amountTo = document.getElementById('amountTo');
        this.elements.currencyFrom = document.getElementById('currencyFrom');
        this.elements.currencyTo = document.getElementById('currencyTo');
        this.elements.flagFrom = document.getElementById('flagFrom');
        this.elements.flagTo = document.getElementById('flagTo');
        this.elements.codeFrom = document.getElementById('codeFrom');
        this.elements.codeTo = document.getElementById('codeTo');
        this.elements.swapBtn = document.getElementById('swapBtn');
        this.elements.rateDisplay = document.getElementById('rateDisplay');
        this.elements.lastUpdateTime = document.getElementById('lastUpdateTime');
        this.elements.statusMessage = document.getElementById('statusMessage');
        this.elements.loadingOverlay = document.getElementById('loadingOverlay');
    },

    /**
     * Set up event listeners
     */
    setupEventListeners() {
        // Amount input - real-time conversion
        this.elements.amountFrom.addEventListener('input', (e) => {
            this.handleAmountInput(e);
            this.updateConversion();
        });

        // Currency selection changes
        this.elements.currencyFrom.addEventListener('change', () => {
            this.updateCurrencyDisplay();
            this.updateConversion();
        });

        this.elements.currencyTo.addEventListener('change', () => {
            this.updateCurrencyDisplay();
            this.updateConversion();
        });

        // Swap button
        this.elements.swapBtn.addEventListener('click', () => {
            this.swapCurrencies();
        });

        // Allow only numbers and decimal point in amount input
        this.elements.amountFrom.addEventListener('keypress', (e) => {
            const char = String.fromCharCode(e.keyCode);
            const currentValue = e.target.value;

            // Allow numbers, decimal point (only one), and backspace
            if (!/[\d.]/.test(char)) {
                e.preventDefault();
                return;
            }

            // Prevent multiple decimal points
            if (char === '.' && currentValue.includes('.')) {
                e.preventDefault();
            }
        });
    },

    /**
     * Handle amount input
     * @param {Event} e - Input event
     */
    handleAmountInput(e) {
        let value = e.target.value;

        // Remove any non-numeric characters except decimal point
        value = value.replace(/[^\d.]/g, '');

        // Ensure only one decimal point
        const parts = value.split('.');
        if (parts.length > 2) {
            value = parts[0] + '.' + parts.slice(1).join('');
        }

        e.target.value = value;
    },

    /**
     * Update currency flags and codes display
     */
    updateCurrencyDisplay() {
        const fromCurrency = this.elements.currencyFrom.value;
        const toCurrency = this.elements.currencyTo.value;

        // Update flags
        this.elements.flagFrom.src = `assets/img/flags/${fromCurrency}.png`;
        this.elements.flagFrom.alt = `${fromCurrency} flag`;
        this.elements.flagTo.src = `assets/img/flags/${toCurrency}.png`;
        this.elements.flagTo.alt = `${toCurrency} flag`;

        // Update currency codes
        this.elements.codeFrom.textContent = fromCurrency;
        this.elements.codeTo.textContent = toCurrency;
    },

    /**
     * Update conversion calculation and display
     */
    updateConversion() {
        const amount = parseFloat(this.elements.amountFrom.value) || 0;
        const fromCurrency = this.elements.currencyFrom.value;
        const toCurrency = this.elements.currencyTo.value;

        // Get conversion rate
        const rate = api.getRate(fromCurrency, toCurrency);
        
        if (rate === null) {
            this.elements.amountTo.textContent = '---';
            this.elements.rateDisplay.textContent = i18n.get('rate') + ': ---';
            return;
        }

        // Calculate converted amount
        const convertedAmount = amount * rate;

        // Format and display result
        this.elements.amountTo.textContent = this.formatNumber(convertedAmount);

        // Display exchange rate
        this.elements.rateDisplay.textContent = i18n.formatRate(
            fromCurrency,
            toCurrency,
            this.formatNumber(rate, 5)
        );
    },

    /**
     * Swap source and target currencies
     */
    swapCurrencies() {
        const fromValue = this.elements.currencyFrom.value;
        const toValue = this.elements.currencyTo.value;

        // Swap currency selections
        this.elements.currencyFrom.value = toValue;
        this.elements.currencyTo.value = fromValue;

        // Update display and conversion
        this.updateCurrencyDisplay();
        this.updateConversion();
    },

    /**
     * Format number for display
     * @param {number} num - Number to format
     * @param {number} decimals - Number of decimal places (default: 2)
     * @returns {string} Formatted number
     */
    formatNumber(num, decimals = 2) {
        if (isNaN(num)) return '0';

        // For very large numbers, use more compact format
        if (Math.abs(num) >= 1000000) {
            return num.toLocaleString(i18n.currentLang, {
                minimals: decimals,
                maximumFractionDigits: decimals
            });
        }

        // For regular numbers, use standard formatting
        return num.toLocaleString(i18n.currentLang, {
            minimumFractionDigits: decimals,
            maximumFractionDigits: decimals
        });
    },

    /**
     * Handle successful rates loading
     * @param {Object} data - Rates data
     */
    handleRatesLoaded(data) {
        // Update last update time
        this.updateLastUpdateTime(data.lastUpdate);

        // Show status message based on source
        if (data.isOnline) {
            this.showSuccess(i18n.get('statusOnline'));
        } else {
            this.showWarning(
                data.source === 'localStorage' 
                    ? i18n.get('statusOffline')
                    : i18n.get('statusError')
            );
        }
    },

    /**
     * Update last update timestamp
     * @param {string} timestamp - ISO timestamp or date string
     */
    updateLastUpdateTime(timestamp) {
        if (!timestamp) {
            this.elements.lastUpdateTime.textContent = '--';
            return;
        }

        try {
            const date = new Date(timestamp);
            
            // Format: Oct 24, 2023 - 14:20 UTC
            const formatted = date.toLocaleString(i18n.currentLang, {
                month: 'short',
                day: 'numeric',
                year: 'numeric',
                hour: '2-digit',
                minute: '2-digit',
                timeZoneName: 'short'
            });

            this.elements.lastUpdateTime.textContent = formatted;
        } catch (error) {
            // If parsing fails, just show the raw timestamp
            this.elements.lastUpdateTime.textContent = timestamp;
        }
    },

    /**
     * Show loading state
     */
    showLoading() {
        if (this.elements.loadingOverlay) {
            this.elements.loadingOverlay.classList.add('active');
        }
    },

    /**
     * Hide loading state
     */
    hideLoading() {
        if (this.elements.loadingOverlay) {
            this.elements.loadingOverlay.classList.remove('active');
        }
    },

    /**
     * Show success message
     * @param {string} message 
     */
    showSuccess(message) {
        this.elements.statusMessage.textContent = message;
        this.elements.statusMessage.className = 'status-message success';
        this.autoHideMessage();
    },

    /**
     * Show warning message
     * @param {string} message 
     */
    showWarning(message) {
        this.elements.statusMessage.textContent = message;
        this.elements.statusMessage.className = 'status-message';
    },

    /**
     * Show error message
     * @param {string} message 
     */
    showError(message) {
        this.elements.statusMessage.textContent = message;
        this.elements.statusMessage.className = 'status-message error';
    },

    /**
     * Auto-hide status message after delay
     */
    autoHideMessage() {
        setTimeout(() => {
            if (this.elements.statusMessage.classList.contains('success')) {
                this.elements.statusMessage.textContent = '';
            }
        }, 5000);
    }
};

// Initialize app when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => app.init());
} else {
    app.init();
}
