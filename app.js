/**
 * Certi-Pay — Script d'Activation et d'Enregistrement PWA & Payment Handler
 * Enregistre Certi-Pay dans le gestionnaire de paiements natif du navigateur (W3C Web Payments)
 * Domaine officiel : https://monetic.ai.studio/
 */

(function () {
  'use strict';

  async function initializeCertiPayHandler() {
    const statusElement = document.getElementById('registration-status');

    function updateStatus(message, isSuccess, isWarning) {
      if (!statusElement) return;
      statusElement.innerText = message;
      if (isSuccess) {
        statusElement.style.color = '#16a34a';
      } else if (isWarning) {
        statusElement.style.color = '#d97706';
      } else {
        statusElement.style.color = '#dc2626';
      }
    }

    // 1. Vérification du support des Service Workers
    if (!('serviceWorker' in navigator)) {
      updateStatus("✕ Votre navigateur ne supporte pas les Service Workers.", false, false);
      return;
    }

    try {
      // 2. Enregistrement du Service Worker de paiement
      const registration = await navigator.serviceWorker.register('/payment-service-worker.js', {
        scope: '/'
      });
      await navigator.serviceWorker.ready;

      // 3. Détection et configuration du PaymentManager (Chromium & W3C)
      if ('paymentManager' in registration) {
        const pm = registration.paymentManager;

        // Configuration de l'instrument de paiement pour le navigateur
        if (pm.instruments && typeof pm.instruments.set === 'function') {
          await pm.instruments.set('certipay-instrument', {
            name: 'Certi-Pay',
            icons: [
              {
                src: '/images/icon-192.png',
                sizes: '192x192',
                type: 'image/png'
              },
              {
                src: '/images/icon-512.png',
                sizes: '512x512',
                type: 'image/png'
              }
            ],
            enabledMethods: ['https://monetic.ai.studio/']
          });
        }

        // Configuration des délégations (W3C Payment Handler Section 4)
        if (typeof pm.enableDelegations === 'function') {
          try {
            await pm.enableDelegations(['shippingAddress', 'payerName', 'payerEmail', 'payerPhone']);
          } catch (e) {
            console.warn('[Certi-Pay] enableDelegations notice:', e);
          }
        }

        // Configuration du userHint
        if ('userHint' in pm) {
          pm.userHint = 'Certi-Pay Monétique P2P';
        }

        updateStatus("✓ Certi-Pay est prêt et activé sur cet appareil !", true, false);
        console.log("[Certi-Pay] Payment Handler enregistré avec succès sur https://monetic.ai.studio/");
      } else {
        // Le Service Worker est actif, mais l'API PaymentManager n'est pas exposée par ce navigateur
        updateStatus("✓ Service Worker actif (Payment Handler standard en attente du navigateur).", false, true);
      }
    } catch (err) {
      console.error("[Certi-Pay] Erreur d'initialisation du Payment Handler :", err);
      updateStatus("✕ Erreur d'initialisation du service de paiement.", false, false);
    }
  }

  // Déclenchement automatique au chargement
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeCertiPayHandler);
  } else {
    initializeCertiPayHandler();
  }

  // Exposition pour invocation manuelle
  window.initializeCertiPayHandler = initializeCertiPayHandler;
})();
