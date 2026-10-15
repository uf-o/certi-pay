/**
 * Certi-Pay — Web Payments Service Worker
 * Protocole W3C Payment Handler API (Working Draft)
 * Écoute et traite les événements 'canmakepayment' et 'paymentrequest'
 * Domaine officiel : https://monetic.ai.studio/
 */

// Cycle de vie standard Service Worker
self.addEventListener('install', (event) => {
  // Activation immédiate sans attendre l'invalidation des clients
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  // Prise de contrôle immédiate de tous les clients ouverts
  event.waitUntil(self.clients.claim());
});

/**
 * 1. Événement 'canmakepayment' (W3C Section 5)
 * Signal envoyé par le navigateur lorsqu'un site marchand vérifie si Certi-Pay peut régler l'achat.
 */
self.addEventListener('canmakepayment', (event) => {
  event.respondWith(Promise.resolve(true));
});

/**
 * 2. Événement 'paymentrequest' (W3C Section 6)
 * Déclenché lorsque l'acheteur valide son choix d'utiliser Certi-Pay sur le site marchand.
 */
self.addEventListener('paymentrequest', (event) => {
  const total = event.total || { value: '0.00', currency: 'EUR' };
  const requestedAmount = total.value || '0.00';
  const requestedCurrency = total.currency || 'EUR';

  // URL du conteneur de paiement sécurisé avec injection dynamique des paramètres
  const checkoutUrl = `/checkout.html?amount=${encodeURIComponent(requestedAmount)}&currency=${encodeURIComponent(requestedCurrency)}`;

  event.respondWith(
    new Promise((resolve, reject) => {
      // Ouverture de la fenêtre graphique selon la spécification formelle W3C
      const openWindowPromise = (typeof event.openWindow === 'function')
        ? event.openWindow(checkoutUrl)
        : self.clients.openWindow(checkoutUrl);

      openWindowPromise
        .then((windowClient) => {
          if (!windowClient) {
            throw new Error("Ouverture du conteneur sécurisé Certi-Pay impossible.");
          }

          // Écouteur unique de retour de transaction émis par checkout.js
          function messageListener(messageEvent) {
            if (messageEvent.data && messageEvent.data.type === 'TRANSACTION_FINISHED') {
              self.removeEventListener('message', messageListener);
              const result = messageEvent.data.result || {};

              if (result.status === 'SUCCESS') {
                // Paquet normalisé PaymentHandlerResponse (W3C Section 8.1)
                resolve({
                  methodName: 'https://monetic.ai.studio/',
                  details: {
                    status: 'SUCCESS',
                    transactionId: result.transactionId || ('CPAY-' + Math.random().toString(36).substring(2, 10).toUpperCase()),
                    amount: requestedAmount,
                    currency: requestedCurrency,
                    timestamp: new Date().toISOString()
                  }
                });
              } else {
                // Annulation volontaire par l'acheteur
                reject(new DOMException("Transaction annulée par l'utilisateur.", "AbortError"));
              }
            }
          }

          self.addEventListener('message', messageListener);
        })
        .catch((error) => {
          console.error("[Certi-Pay ServiceWorker] Erreur de traitement du tunnel :", error);
          reject(error);
        });
    })
  );
});
