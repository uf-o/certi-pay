/**
 * Certi-Pay — Logique Interne du Tunnel de Paiement Sécurisé (checkout.js)
 * Conforme W3C Web Payments & Chromium Payment Handler
 * Domaine officiel : https://monetic.ai.studio/
 */

(function () {
  'use strict';

  // 1. Extraction dynamique des paramètres d'URL injectés par le Service Worker
  const urlParams = new URLSearchParams(window.location.search);
  const rawAmount = urlParams.get('amount') || '0.00';
  const currency = (urlParams.get('currency') || 'EUR').toUpperCase();
  const parsedAmount = parseFloat(rawAmount);

  // Auto-protection PWA: si ouvert directement sans transaction marchand active, basculer sur l'app
  if (!urlParams.has('amount') || isNaN(parsedAmount) || parsedAmount <= 0) {
    window.location.replace('/');
    return;
  }

  // 2. Formatage et affichage du montant
  const amountElement = document.getElementById('payment-amount');
  if (amountElement) {
    const formattedAmount = isNaN(parsedAmount) ? rawAmount : parsedAmount.toFixed(2);
    amountElement.innerText = `${formattedAmount} ${currency}`;
  }

  // 3. Validation de la transaction par l'acheteur
  const confirmBtn = document.getElementById('confirm-btn');
  if (confirmBtn) {
    confirmBtn.addEventListener('click', () => {
      confirmBtn.disabled = true;
      confirmBtn.innerHTML = `
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" class="animate-spin" style="animation: spin 1s linear infinite;">
          <circle cx="12" cy="12" r="10" stroke-opacity="0.25"></circle>
          <path d="M12 2a10 10 0 0 1 10 10" stroke-opacity="0.75"></path>
        </svg>
        <span>Règlement en cours...</span>
      `;

      // Génération cryptographique de l'identifiant unique de transaction
      let randomSuffix = '';
      if (window.crypto && crypto.randomUUID) {
        randomSuffix = crypto.randomUUID().replace(/-/g, '').substring(0, 8).toUpperCase();
      } else {
        randomSuffix = Math.random().toString(36).substring(2, 10).toUpperCase();
      }
      const secureTxId = `CPAY-${randomSuffix}`;

      // Envoi du message au Service Worker de paiement
      if (navigator.serviceWorker && navigator.serviceWorker.controller) {
        try {
          navigator.serviceWorker.controller.postMessage({
            type: 'TRANSACTION_FINISHED',
            result: {
              status: 'SUCCESS',
              transactionId: secureTxId,
              amount: rawAmount,
              currency: currency,
              confirmedAt: new Date().toISOString()
            }
          });
        } catch (_) {}
      }

      // Fermeture ou redirection fluide vers l'application principale
      setTimeout(() => {
        try { window.close(); } catch (_) {}
        window.location.replace('/?status=payment_confirmed');
      }, 300);
    });
  }

  // 4. Annulation par l'acheteur
  const cancelBtn = document.getElementById('cancel-btn');
  if (cancelBtn) {
    cancelBtn.addEventListener('click', () => {
      cancelBtn.disabled = true;
      cancelBtn.innerText = "Retour à l'application...";

      if (navigator.serviceWorker && navigator.serviceWorker.controller) {
        try {
          navigator.serviceWorker.controller.postMessage({
            type: 'TRANSACTION_FINISHED',
            result: {
              status: 'CANCELLED',
              reason: "User cancelled payment"
            }
          });
        } catch (_) {}
      }

      setTimeout(() => {
        try { window.close(); } catch (_) {}
        window.location.replace('/');
      }, 150);
    });
  }
})();
