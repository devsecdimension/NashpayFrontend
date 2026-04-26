/**
 * NashPay Payment Gateway SDK
 * Version: 1.0.0
 * Author: NashPay Team
 * 
 * A lightweight, production-ready JavaScript SDK for integrating
 * NashPay payment gateway into your website or application.
 * 
 * @license MIT
 * @requires None (standalone library)
 * 
 * CDN URL: https://cdn.nashpay.com/nashpay-sdk@1.0.0.min.js
 * 
 * Quick Start:
 * -----------
 * const nashpay = new NashPay({ publicKey: 'pk_live_xxx' });
 * nashpay.pay({ amount: 5000, currency: 'PKR', ... });
 */

(function(window, document) {
  'use strict';

  // Version and Constants
  const VERSION = '1.0.0';
  const SDK_NAME = 'NashPay SDK';
  const DEFAULT_TIMEOUT = 30000; // 30 seconds
  const SUPPORTED_CURRENCIES = ['PKR', 'USD', 'AED', 'GBP', 'EUR'];
  const PAYMENT_METHODS = ['card', 'bank', 'wallet', 'mobile_money'];

  /**
   * NashPay Constructor
   * @param {Object} config - Configuration object
   * @param {string} config.publicKey - Your NashPay public key (required)
   * @param {string} config.mode - 'production' or 'sandbox' (default: 'sandbox')
   * @param {string} config.apiVersion - API version to use (default: 'v1')
   * @param {boolean} config.debug - Enable debug logging (default: false)
   * @param {number} config.timeout - Request timeout in ms (default: 30000)
   */
  function NashPay(config) {
    if (!config || !config.publicKey) {
      throw new Error('NashPay: Missing required parameter "publicKey"');
    }

    this.config = {
      publicKey: config.publicKey,
      mode: config.mode || 'sandbox',
      apiVersion: config.apiVersion || 'v1',
      debug: config.debug || false,
      timeout: config.timeout || DEFAULT_TIMEOUT,
      baseUrl: this._getBaseUrl(config.mode || 'sandbox'),
      version: VERSION
    };

    this.initialized = true;
    this._logDebug('NashPay SDK initialized', this.config);
  }

  /**
   * Get API base URL based on mode
   * @private
   */
  NashPay.prototype._getBaseUrl = function(mode) {
    return mode === 'production'
      ? 'https://api.nashpay.com'
      : 'https://sandbox-api.nashpay.com';
  };

  /**
   * Debug logging utility
   * @private
   */
  NashPay.prototype._logDebug = function(message, data) {
    if (this.config.debug) {
      console.log(`[${SDK_NAME}] ${message}`, data || '');
    }
  };

  /**
   * Generate unique transaction ID
   * @private
   */
  NashPay.prototype._generateTransactionId = function() {
    return 'txn_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
  };

  /**
   * Validate payment configuration
   * @private
   */
  NashPay.prototype._validatePaymentConfig = function(config) {
    const errors = [];

    if (!config.amount || config.amount <= 0) {
      errors.push('Amount must be greater than 0');
    }

    if (!config.currency || !SUPPORTED_CURRENCIES.includes(config.currency)) {
      errors.push(`Currency must be one of: ${SUPPORTED_CURRENCIES.join(', ')}`);
    }

    if (!config.description) {
      errors.push('Description is required');
    }

    if (config.paymentMethod && !PAYMENT_METHODS.includes(config.paymentMethod)) {
      errors.push(`Payment method must be one of: ${PAYMENT_METHODS.join(', ')}`);
    }

    if (config.customerId && typeof config.customerId !== 'string') {
      errors.push('Customer ID must be a string');
    }

    return errors;
  };

  /**
   * Make HTTP request to NashPay API
   * @private
   */
  NashPay.prototype._request = function(method, endpoint, data, callback) {
    const self = this;
    const url = this.config.baseUrl + '/api/' + this.config.apiVersion + endpoint;

    const xhr = new XMLHttpRequest();
    xhr.timeout = this.config.timeout;

    xhr.onload = function() {
      try {
        const response = JSON.parse(xhr.responseText);
        if (xhr.status >= 200 && xhr.status < 300) {
          callback(null, response);
        } else {
          callback(new Error(response.message || 'Request failed'), null);
        }
      } catch (e) {
        callback(new Error('Failed to parse response'), null);
      }
    };

    xhr.onerror = function() {
      callback(new Error('Network error'), null);
    };

    xhr.ontimeout = function() {
      callback(new Error('Request timeout'), null);
    };

    xhr.open(method, url, true);
    xhr.setRequestHeader('Content-Type', 'application/json');
    xhr.setRequestHeader('Authorization', 'Bearer ' + this.config.publicKey);
    xhr.setRequestHeader('User-Agent', SDK_NAME + '/' + VERSION);

    if (data) {
      xhr.send(JSON.stringify(data));
    } else {
      xhr.send();
    }

    this._logDebug(`${method} ${endpoint}`, data);
  };

  /**
   * Main payment method
   * @param {Object} paymentConfig - Payment configuration
   * @param {number} paymentConfig.amount - Payment amount in smallest unit (required)
   * @param {string} paymentConfig.currency - Payment currency (default: 'PKR')
   * @param {string} paymentConfig.description - Payment description (required)
   * @param {string} paymentConfig.orderId - Your order ID
   * @param {string} paymentConfig.customerId - Customer ID
   * @param {string} paymentConfig.customerEmail - Customer email
   * @param {string} paymentConfig.paymentMethod - Payment method (optional)
   * @param {string} paymentConfig.returnUrl - URL to return after payment
   * @param {Function} paymentConfig.onSuccess - Success callback
   * @param {Function} paymentConfig.onError - Error callback
   * @param {Function} paymentConfig.onCancel - Cancel callback
   */
  NashPay.prototype.pay = function(paymentConfig) {
    const self = this;

    // Validate configuration
    const errors = this._validatePaymentConfig(paymentConfig);
    if (errors.length > 0) {
      const error = new Error('Validation failed: ' + errors.join(', '));
      if (paymentConfig.onError) {
        paymentConfig.onError(error);
      }
      return;
    }

    const transactionId = this._generateTransactionId();
    const payload = {
      transactionId: transactionId,
      amount: paymentConfig.amount,
      currency: paymentConfig.currency || 'PKR',
      description: paymentConfig.description,
      orderId: paymentConfig.orderId,
      customerId: paymentConfig.customerId,
      customerEmail: paymentConfig.customerEmail,
      paymentMethod: paymentConfig.paymentMethod,
      returnUrl: paymentConfig.returnUrl || window.location.href,
      metadata: paymentConfig.metadata || {}
    };

    this._request('POST', '/payments/initiate', payload, function(err, response) {
      if (err) {
        self._logDebug('Payment initiation failed', err);
        if (paymentConfig.onError) {
          paymentConfig.onError(err);
        }
        return;
      }

      self._logDebug('Payment initiated successfully', response);
      self._openPaymentModal(response, paymentConfig, transactionId);
    });
  };

  /**
   * Open payment modal iframe
   * @private
   */
  NashPay.prototype._openPaymentModal = function(response, config, transactionId) {
    const self = this;

    // Create modal overlay
    const overlay = document.createElement('div');
    overlay.id = 'nashpay-overlay-' + transactionId;
    overlay.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: rgba(0, 0, 0, 0.5);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 999999;
    `;

    // Create modal container
    const modal = document.createElement('div');
    modal.style.cssText = `
      width: 90%;
      max-width: 500px;
      max-height: 90vh;
      background: white;
      border-radius: 8px;
      box-shadow: 0 10px 40px rgba(0, 0, 0, 0.15);
      overflow: hidden;
      display: flex;
      flex-direction: column;
    `;

    // Close button
    const closeBtn = document.createElement('button');
    closeBtn.innerHTML = '✕';
    closeBtn.style.cssText = `
      position: absolute;
      top: 12px;
      right: 12px;
      width: 32px;
      height: 32px;
      border: none;
      background: #f0f0f0;
      border-radius: 50%;
      cursor: pointer;
      font-size: 20px;
      color: #666;
      z-index: 1000000;
    `;

    closeBtn.onclick = function() {
      overlay.remove();
      if (config.onCancel) {
        config.onCancel();
      }
    };

    // Create iframe
    const iframe = document.createElement('iframe');
    iframe.src = response.paymentUrl;
    iframe.style.cssText = `
      width: 100%;
      height: 600px;
      border: none;
      flex: 1;
    `;

    // Message handler for payment completion
    window.addEventListener('message', function(event) {
      if (event.origin !== self.config.baseUrl) return;

      if (event.data.type === 'PAYMENT_SUCCESS') {
        overlay.remove();
        if (config.onSuccess) {
          config.onSuccess(event.data.payload);
        }
      } else if (event.data.type === 'PAYMENT_ERROR') {
        overlay.remove();
        if (config.onError) {
          config.onError(new Error(event.data.message));
        }
      } else if (event.data.type === 'PAYMENT_CANCEL') {
        overlay.remove();
        if (config.onCancel) {
          config.onCancel();
        }
      }
    });

    modal.appendChild(iframe);
    modal.appendChild(closeBtn);
    overlay.appendChild(modal);
    document.body.appendChild(overlay);
  };

  /**
   * Verify payment status
   * @param {string} transactionId - Transaction ID to verify
   * @param {Function} callback - Callback function(error, response)
   */
  NashPay.prototype.verifyPayment = function(transactionId, callback) {
    this._request('GET', '/payments/' + transactionId + '/verify', null, callback);
  };

  /**
   * Get payment details
   * @param {string} transactionId - Transaction ID
   * @param {Function} callback - Callback function(error, response)
   */
  NashPay.prototype.getPaymentDetails = function(transactionId, callback) {
    this._request('GET', '/payments/' + transactionId, null, callback);
  };

  /**
   * Refund a payment
   * @param {string} transactionId - Transaction ID to refund
   * @param {Object} refundData - Refund configuration
   * @param {Function} callback - Callback function(error, response)
   */
  NashPay.prototype.refund = function(transactionId, refundData, callback) {
    const payload = {
      reason: refundData.reason || 'Customer Request',
      amount: refundData.amount,
      metadata: refundData.metadata || {}
    };
    this._request('POST', '/payments/' + transactionId + '/refund', payload, callback);
  };

  /**
   * Create payment link (for sharing)
   * @param {Object} config - Payment link configuration
   * @param {Function} callback - Callback function(error, response)
   */
  NashPay.prototype.createPaymentLink = function(config, callback) {
    const payload = {
      amount: config.amount,
      currency: config.currency || 'PKR',
      description: config.description,
      customerId: config.customerId,
      expiresAt: config.expiresAt,
      metadata: config.metadata || {}
    };
    this._request('POST', '/payment-links', payload, callback);
  };

  /**
   * Get supported payment methods
   * @param {Function} callback - Callback function(error, methods)
   */
  NashPay.prototype.getPaymentMethods = function(callback) {
    this._request('GET', '/payment-methods', null, callback);
  };

  /**
   * Get exchange rates
   * @param {string} baseCurrency - Base currency (default: 'PKR')
   * @param {Function} callback - Callback function(error, rates)
   */
  NashPay.prototype.getExchangeRates = function(baseCurrency, callback) {
    this._request('GET', '/exchange-rates?base=' + baseCurrency, null, callback);
  };

  /**
   * Get SDK version
   * @returns {string} SDK version
   */
  NashPay.prototype.getVersion = function() {
    return VERSION;
  };

  /**
   * Check if SDK is initialized
   * @returns {boolean} Initialization status
   */
  NashPay.prototype.isInitialized = function() {
    return this.initialized;
  };

  /**
   * Set debug mode
   * @param {boolean} enabled - Enable/disable debug mode
   */
  NashPay.prototype.setDebugMode = function(enabled) {
    this.config.debug = enabled;
  };

  /**
   * Get configuration
   * @returns {Object} Current configuration
   */
  NashPay.prototype.getConfig = function() {
    return {
      mode: this.config.mode,
      apiVersion: this.config.apiVersion,
      baseUrl: this.config.baseUrl,
      version: this.config.version
    };
  };

  // Export to global scope
  window.NashPay = NashPay;

  // Automatic initialization (optional)
  if (document.currentScript && document.currentScript.dataset.publicKey) {
    window.nashpay = new NashPay({
      publicKey: document.currentScript.dataset.publicKey,
      mode: document.currentScript.dataset.mode || 'sandbox'
    });
  }

})(window, document);

  /**
   * Create an embedded payment modal
   * @param {Object} config - Modal configuration
   */
  NashPay.prototype.createModal = function(config) {
    const modalId = 'nashpay-modal-' + Date.now();
    const modal = document.createElement('div');
    modal.id = modalId;
    modal.className = 'nashpay-modal';
    modal.innerHTML = `
      <div class="nashpay-modal-content">
        <div class="nashpay-modal-header">
          <h2>Payment Details</h2>
          <button class="nashpay-modal-close" data-close="true">&times;</button>
        </div>
        <div class="nashpay-modal-body">
          <form id="nashpay-payment-form">
            <div class="form-group">
              <label>Amount (${config.currency || 'PKR'})</label>
              <input type="number" name="amount" value="${config.amount}" disabled class="form-control" />
            </div>
            <div class="form-group">
              <label>Card Number</label>
              <input type="text" name="cardNumber" placeholder="1234 5678 9012 3456" class="form-control" />
            </div>
            <div class="form-row">
              <div class="form-group">
                <label>Expiry Date</label>
                <input type="text" name="expiryDate" placeholder="MM/YY" class="form-control" />
              </div>
              <div class="form-group">
                <label>CVV</label>
                <input type="text" name="cvv" placeholder="123" class="form-control" />
              </div>
            </div>
            <button type="submit" class="btn btn-primary btn-block">Pay Now</button>
          </form>
        </div>
      </div>
    `;

    document.body.appendChild(modal);

    // Add styles if not already added
    if (!document.getElementById('nashpay-styles')) {
      const styles = document.createElement('style');
      styles.id = 'nashpay-styles';
      styles.textContent = this._getModalStyles();
      document.head.appendChild(styles);
    }

    // Handle form submission
    const form = modal.querySelector('#nashpay-payment-form');
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (config.onSubmit) {
        config.onSubmit({
          amount: config.amount,
          cardNumber: form.cardNumber.value,
          expiryDate: form.expiryDate.value,
          cvv: form.cvv.value
        });
      }
    });

    // Handle close button
    const closeBtn = modal.querySelector('[data-close]');
    closeBtn.addEventListener('click', () => {
      modal.remove();
      if (config.onCancel) {
        config.onCancel();
      }
    });

    return modalId;
  };

  /**
   * Validate card number using Luhn algorithm
   * @param {String} cardNumber - Card number to validate
   */
  NashPay.prototype.validateCard = function(cardNumber) {
    const cleaned = cardNumber.replace(/\D/g, '');
    if (cleaned.length < 13 || cleaned.length > 19) {
      return false;
    }

    let sum = 0;
    let isEven = false;

    for (let i = cleaned.length - 1; i >= 0; i--) {
      let digit = parseInt(cleaned.charAt(i), 10);

      if (isEven) {
        digit *= 2;
        if (digit > 9) {
          digit -= 9;
        }
      }

      sum += digit;
      isEven = !isEven;
    }

    return sum % 10 === 0;
  };

  /**
   * Internal method to send HTTP requests
   * @private
   */
  NashPay.prototype._sendRequest = function(method, endpoint, data, callback) {
    const xhr = new XMLHttpRequest();
    const url = this.config.baseUrl + endpoint;

    xhr.open(method, url, true);
    xhr.setRequestHeader('Content-Type', 'application/json');
    xhr.setRequestHeader('Authorization', 'Bearer ' + this.config.publicKey);

    xhr.onload = function() {
      try {
        const response = JSON.parse(xhr.responseText);
        callback(response);
      } catch (e) {
        console.error('NashPay: Failed to parse response', e);
        callback({ success: false, message: 'Invalid response' });
      }
    };

    xhr.onerror = function() {
      console.error('NashPay: Request failed');
      callback({ success: false, message: 'Network error' });
    };

    xhr.send(data ? JSON.stringify(data) : null);
  };

  /**
   * Internal method to handle errors
   * @private
   */
  NashPay.prototype._handleError = function(message, callback) {
    console.error('NashPay Error:', message);
    if (callback && typeof callback === 'function') {
      callback({ success: false, message: message });
    }
  };

  /**
   * Internal method to get modal CSS styles
   * @private
   */
  NashPay.prototype._getModalStyles = function() {
    return `
      .nashpay-modal {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.5);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 9999;
      }

      .nashpay-modal-content {
        background: white;
        border-radius: 8px;
        width: 90%;
        max-width: 400px;
        box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
      }

      .nashpay-modal-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 20px;
        border-bottom: 1px solid #e5e7eb;
      }

      .nashpay-modal-header h2 {
        margin: 0;
        font-size: 1.25rem;
      }

      .nashpay-modal-close {
        background: none;
        border: none;
        font-size: 1.5rem;
        cursor: pointer;
        color: #6b7280;
      }

      .nashpay-modal-body {
        padding: 20px;
      }

      .form-group {
        margin-bottom: 15px;
      }

      .form-group label {
        display: block;
        margin-bottom: 5px;
        font-size: 0.875rem;
        font-weight: 500;
        color: #374151;
      }

      .form-control {
        width: 100%;
        padding: 8px 12px;
        border: 1px solid #d1d5db;
        border-radius: 4px;
        font-size: 1rem;
      }

      .form-control:focus {
        outline: none;
        ring: 2px;
        ring-color: #3b82f6;
        border-color: transparent;
      }

      .form-row {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 15px;
      }

      .btn {
        padding: 10px 15px;
        border: none;
        border-radius: 4px;
        cursor: pointer;
        font-weight: 500;
      }

      .btn-primary {
        background: #2563eb;
        color: white;
      }

      .btn-primary:hover {
        background: #1d4ed8;
      }

      .btn-block {
        width: 100%;
      }
    `;
  };

  // Export to global scope
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = NashPay;
  } else {
    window.NashPay = NashPay;
  }

})(typeof window !== 'undefined' ? window : global);
