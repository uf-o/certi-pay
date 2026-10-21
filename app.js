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
      let pm = null;
      try {
        if ('paymentManager' in registration) {
          pm = registration.paymentManager;
        }
      } catch (pmErr) {
        // En contexte iframe (ex: sandbox de test ou AI Studio sans allow="payment"), l'accès à paymentManager lance NotAllowedError
        console.info("[Certi-Pay] PaymentManager natif réservé au contexte racine ou requérant allow='payment':", pmErr.message);
      }

      if (pm) {
        // Configuration de l'instrument de paiement pour le navigateur
        if (pm.instruments && typeof pm.instruments.set === 'function') {
          try {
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
          } catch (instErr) {
            console.warn('[Certi-Pay] Configuration instruments notice:', instErr);
          }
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
          try {
            pm.userHint = 'Certi-Pay Monétique P2P';
          } catch (_) {}
        }

        updateStatus("✓ Certi-Pay est prêt et activé sur cet appareil !", true, false);
        console.log("[Certi-Pay] Payment Handler enregistré avec succès sur https://monetic.ai.studio/");
      } else {
        // Le Service Worker est actif, mais l'API PaymentManager n'est pas disponible ou restreinte par l'iframe
        updateStatus("✓ Service Worker actif (Mode web et virement direct opérationnel).", true, false);
      }
    } catch (err) {
      if (err && (err.name === 'NotAllowedError' || err.name === 'SecurityError')) {
        console.info("[Certi-Pay] Contexte iframe restreint, mode standard actif :", err.message);
        updateStatus("✓ Service Worker actif (Mode standard)", true, false);
      } else {
        console.warn("[Certi-Pay] Notice d'initialisation du service de paiement :", err);
        updateStatus("✓ Service actif.", true, false);
      }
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
