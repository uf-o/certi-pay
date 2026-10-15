/**
 * Certi-Pay — Universal Merchant Drop-In SDK
 * Protocole W3C Web Payments (Payment Request + Payment Handler API)
 * Domaine officiel : https://monetic.ai.studio/
 * 
 * Utilisation sur n'importe quel site e-commerce :
 * <script src="https://monetic.ai.studio/certipay-merchant-sdk.js" async></script>
 * <div id="certipay-button-container" data-amount="49.90" data-currency="EUR" data-merchant-id="CPAY_M_XXXX"></div>
 */

(function (window, document) {
  'use strict';

  var BASE_URL = 'https://monetic.ai.studio';
  var SDK_VERSION = '1.4.0-w3c';

  var CertiPay = {
    version: SDK_VERSION,
    baseUrl: BASE_URL,
    isW3CSupported: false,

    /**
     * Vérifie la compatibilité du navigateur avec l'API standard W3C PaymentRequest
     */
    checkSupport: function () {
      this.isW3CSupported = !!(window.PaymentRequest);
      return this.isW3CSupported;
    },

    /**
     * Envoie la télémétrie de traçabilité automatique au serveur Certi-Pay
     * Permet à l'administrateur et au marchand de tracer l'installation en temps réel
     */
    sendTelemetry: function (eventType, extraData) {
      try {
        var currentOrigin = window.location.origin || (window.location.protocol + '//' + window.location.host);
        var currentUrl = window.location.href;
        var hostname = window.location.hostname || 'unknown-host';

        var payload = {
          eventType: eventType || 'PAGE_VIEW',
          domain: currentOrigin,
          hostname: hostname,
          pageUrl: currentUrl,
          merchantId: (extraData && extraData.merchantId) || 'AUTODETECT',
          sdkVersion: SDK_VERSION,
          w3cSupported: !!window.PaymentRequest,
          userAgent: navigator.userAgent,
          timestamp: new Date().toISOString(),
          details: extraData || {}
        };

        if (navigator.sendBeacon) {
          var blob = new Blob([JSON.stringify(payload)], { type: 'application/json' });
          navigator.sendBeacon(BASE_URL + '/api/merchant/telemetry/ping', blob);
        } else {
          fetch(BASE_URL + '/api/merchant/telemetry/ping', {
            method: 'POST',
            mode: 'cors',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
          }).catch(function () {});
        }
      } catch (err) {
        // Mode silencieux pour ne jamais perturber le site hôte
        console.warn('[CertiPay SDK] Telemetry ping skipped:', err);
      }
    },

    /**
     * Déclenche le paiement W3C Web Payments
     * @param {Object} options Configuration de la transaction
     * @returns {Promise<Object>} Résultat de la transaction
     */
    pay: function (options) {
      var self = this;
      options = options || {};

      var amount = parseFloat(options.amount || 0).toFixed(2);
      var currency = (options.currency || 'EUR').toUpperCase();
      var label = options.label || 'Commande en ligne';
      var merchantId = options.merchantId || 'DIRECT_STORE';

      self.sendTelemetry('PAYMENT_INITIATED', {
        amount: amount,
        currency: currency,
        label: label,
        merchantId: merchantId
      });

      return new Promise(function (resolve, reject) {
        if (!window.PaymentRequest) {
          // Fallback d'ouverture sécurisée si le navigateur ne supporte pas l'API W3C PaymentRequest
          var fallbackUrl = BASE_URL + '/checkout.html?amount=' + encodeURIComponent(amount) +
            '&currency=' + encodeURIComponent(currency) +
            '&merchantId=' + encodeURIComponent(merchantId) +
            '&origin=' + encodeURIComponent(window.location.origin);

          var width = 450;
          var height = 650;
          var left = (window.screen.width - width) / 2;
          var top = (window.screen.height - height) / 2;

          var popup = window.open(
            fallbackUrl,
            'CertiPayCheckout',
            'width=' + width + ',height=' + height + ',top=' + top + ',left=' + left + ',toolbar=no,menubar=no'
          );

          if (!popup) {
            var err = new Error('Le bloqueur de fenêtres a empêché l\'ouverture du tunnel Certi-Pay.');
            if (typeof options.onError === 'function') options.onError(err);
            return reject(err);
          }

          var listener = function (event) {
            if (event.origin !== BASE_URL) return;
            if (event.data && event.data.type === 'TRANSACTION_FINISHED') {
              window.removeEventListener('message', listener);
              var res = event.data.result;
              if (res && res.status === 'SUCCESS') {
                self.sendTelemetry('PAYMENT_SUCCESS', res);
                if (typeof options.onSuccess === 'function') options.onSuccess(res);
                resolve(res);
              } else {
                self.sendTelemetry('PAYMENT_CANCELLED', res);
                if (typeof options.onCancel === 'function') options.onCancel();
                reject(new Error('Transaction annulée par l\'acheteur.'));
              }
            }
          };

          window.addEventListener('message', listener);
          return;
        }

        // Flux W3C Natif
        var paymentMethods = [{
          supportedMethods: BASE_URL + '/',
          data: {
            merchantId: merchantId,
            origin: window.location.origin
          }
        }];

        var paymentDetails = {
          total: {
            label: label,
            amount: { currency: currency, value: amount }
          }
        };

        try {
          var request = new PaymentRequest(paymentMethods, paymentDetails);

          request.canMakePayment().then(function (canPay) {
            console.log('[CertiPay SDK] canMakePayment result:', canPay);
          }).catch(function () {});

          request.show().then(function (instrumentResponse) {
            var details = instrumentResponse.details || {};
            var txResult = {
              status: 'SUCCESS',
              transactionId: details.transactionId || ('CPAY-' + Math.random().toString(36).substring(2, 10).toUpperCase()),
              amount: amount,
              currency: currency,
              merchantId: merchantId,
              timestamp: new Date().toISOString()
            };

            instrumentResponse.complete('success').then(function () {
              self.sendTelemetry('PAYMENT_SUCCESS', txResult);
              if (typeof options.onSuccess === 'function') options.onSuccess(txResult);
              resolve(txResult);
            });
          }).catch(function (err) {
            if (err.name === 'AbortError') {
              self.sendTelemetry('PAYMENT_CANCELLED', { reason: 'User aborted' });
              if (typeof options.onCancel === 'function') options.onCancel();
              reject(new Error('Paiement annulé par l\'utilisateur.'));
            } else {
              self.sendTelemetry('PAYMENT_ERROR', { error: err.message });
              if (typeof options.onError === 'function') options.onError(err);
              reject(err);
            }
          });
        } catch (setupErr) {
          self.sendTelemetry('PAYMENT_SETUP_ERROR', { error: setupErr.message });
          if (typeof options.onError === 'function') options.onError(setupErr);
          reject(setupErr);
        }
      });
    },

    /**
     * Génère et injecte le bouton graphique officiel Certi-Pay dans un conteneur
     */
    renderButton: function (selectorOrEl, options) {
      options = options || {};
      var target = typeof selectorOrEl === 'string' ? document.querySelector(selectorOrEl) : selectorOrEl;
      if (!target) return;

      var amount = options.amount || target.getAttribute('data-amount') || '0.00';
      var currency = options.currency || target.getAttribute('data-currency') || 'EUR';
      var merchantId = options.merchantId || target.getAttribute('data-merchant-id') || 'AUTODETECT';
      var theme = options.theme || target.getAttribute('data-theme') || 'dark'; // dark (#002470) or light

      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'certipay-checkout-button';
      btn.style.display = 'inline-flex';
      btn.style.alignItems = 'center';
      btn.style.justifyContent = 'center';
      btn.style.gap = '10px';
      btn.style.padding = '12px 24px';
      btn.style.backgroundColor = theme === 'light' ? '#ffffff' : '#002470';
      btn.style.color = theme === 'light' ? '#002470' : '#ffffff';
      btn.style.border = theme === 'light' ? '2px solid #002470' : 'none';
      btn.style.borderRadius = '12px';
      btn.style.fontFamily = '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
      btn.style.fontSize = '15px';
      btn.style.fontWeight = '700';
      btn.style.letterSpacing = '-0.2px';
      btn.style.cursor = 'pointer';
      btn.style.boxShadow = '0 4px 14px rgba(0, 36, 112, 0.25)';
      btn.style.transition = 'transform 0.15s ease, background-color 0.15s ease';

      btn.onmouseover = function () {
        btn.style.transform = 'translateY(-1px)';
        btn.style.backgroundColor = theme === 'light' ? '#f0f5ff' : '#001a52';
      };
      btn.onmouseout = function () {
        btn.style.transform = 'translateY(0)';
        btn.style.backgroundColor = theme === 'light' ? '#ffffff' : '#002470';
      };

      btn.innerHTML = '' +
        '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">' +
          '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>' +
          '<polyline points="9 12 11 14 15 10"></polyline>' +
        '</svg>' +
        '<span>Payer avec <strong>Certi-Pay</strong></span>' +
        (parseFloat(amount) > 0 ? '<span style="opacity: 0.85; font-size: 13px; font-weight: 500;">(' + amount + ' ' + currency + ')</span>' : '');

      var self = this;
      btn.onclick = function (e) {
        e.preventDefault();
        self.pay({
          amount: amount,
          currency: currency,
          merchantId: merchantId,
          label: options.label || 'Commande ' + window.location.hostname,
          onSuccess: options.onSuccess,
          onCancel: options.onCancel,
          onError: options.onError
        });
      };

      target.innerHTML = '';
      target.appendChild(btn);
    },

    /**
     * Initialisation automatique sur la page du marchand
     */
    init: function () {
      this.checkSupport();
      // Envoyer un ping de télémétrie dès le chargement du script
      this.sendTelemetry('SDK_MOUNTED');

      // Auto-mount sur les conteneurs déclaratifs
      var containers = document.querySelectorAll('#certipay-button-container, [data-certipay-button]');
      for (var i = 0; i < containers.length; i++) {
        this.renderButton(containers[i]);
      }
    }
  };

  // Exposition globale
  window.CertiPay = CertiPay;

  // Lancement dès que le DOM est prêt
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
      CertiPay.init();
    });
  } else {
    CertiPay.init();
  }

})(window, document);
