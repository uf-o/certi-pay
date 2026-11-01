/**
 * Certi-Pay — PayPal Live Bidirectional Gateway Service
 * 
 * Handles client-side orchestration for:
 * 1. PayPal -> Certi-Pay (Deposit / Balance Inflow via Orders v2)
 * 2. Certi-Pay -> PayPal (Withdrawal / Payout Outflow via Payouts v1)
 * 
 * Note: Credentials and client secret remain strictly protected on the server.
 */

export interface PayPalConfig {
  success: boolean;
  clientId: string;
  mode: 'live' | 'sandbox';
  currency: string;
}

export interface PayPalCreateOrderResponse {
  success: boolean;
  orderId?: string;
  status?: string;
  error?: string;
}

export interface PayPalCaptureResponse {
  success: boolean;
  orderId?: string;
  captureId?: string;
  capturedAmount?: number;
  capturedCurrency?: string;
  payerEmail?: string;
  payerName?: string;
  transaction?: any;
  receipt?: any;
  updated_balances?: any[];
  error?: string;
}

export interface PayPalPayoutResponse {
  success: boolean;
  batch_id?: string;
  batch_status?: string;
  recipient_email?: string;
  amount?: number;
  currency?: string;
  transaction?: any;
  receipt?: any;
  updated_balances?: any[];
  error?: string;
}

declare global {
  interface Window {
    paypal?: any;
  }
}

/**
 * Retrieves the public PayPal configuration from the server-side proxy
 */
export async function getPayPalConfig(): Promise<PayPalConfig> {
  const res = await fetch('/api/paypal/config');
  if (!res.ok) {
    throw new Error('Impossible de charger la configuration PayPal du serveur.');
  }
  return res.json();
}

/**
 * Loads the official PayPal JS SDK script dynamically if not already present
 */
export function loadPayPalSdkScript(clientId: string, currency: string = 'USD'): Promise<void> {
  return new Promise((resolve, reject) => {
    if (window.paypal) {
      resolve();
      return;
    }

    const scriptId = 'paypal-js-sdk-live';
    const existing = document.getElementById(scriptId) as HTMLScriptElement;
    if (existing) {
      existing.addEventListener('load', () => resolve());
      existing.addEventListener('error', (e) => reject(e));
      return;
    }

    const script = document.createElement('script');
    script.id = scriptId;
    script.src = `https://www.paypal.com/sdk/js?client-id=${encodeURIComponent(clientId)}&currency=${encodeURIComponent(currency)}&intent=capture&components=buttons,messages`;
    script.async = true;
    script.onload = () => resolve();
    script.onerror = (err) => reject(new Error('Erreur de chargement du SDK PayPal officiel: ' + err));
    document.head.appendChild(script);
  });
}

/**
 * Requests server-side creation of a PayPal order
 */
export async function createPayPalOrder(amount: number, currency: string = 'USD', userId?: string): Promise<PayPalCreateOrderResponse> {
  const res = await fetch('/api/paypal/create-order', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...(userId ? { 'x-certified-user-id': userId } : {})
    },
    body: JSON.stringify({ amount, currency, user_id: userId })
  });

  const data = await res.json();
  if (!res.ok || !data.success) {
    throw new Error(data.error || 'Erreur lors de la création de la commande PayPal.');
  }
  return data;
}

/**
 * Captures an approved PayPal order and credits the Certi-Pay user balance
 */
export async function capturePayPalOrder(orderId: string, userId?: string): Promise<PayPalCaptureResponse> {
  const res = await fetch('/api/paypal/capture-order', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...(userId ? { 'x-certified-user-id': userId } : {})
    },
    body: JSON.stringify({ orderId, user_id: userId })
  });

  const data = await res.json();
  if (!res.ok || !data.success) {
    throw new Error(data.error || 'Erreur lors de la capture du paiement PayPal.');
  }
  return data;
}

/**
 * Requests a direct Payout to an external PayPal email account
 */
export async function sendPayPalPayout(params: {
  recipientEmail: string;
  amount: number;
  currency?: string;
  note?: string;
  userId?: string;
}): Promise<PayPalPayoutResponse> {
  const res = await fetch('/api/paypal/payout', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...(params.userId ? { 'x-certified-user-id': params.userId } : {})
    },
    body: JSON.stringify({
      recipient_email: params.recipientEmail,
      amount: params.amount,
      currency: params.currency || 'USD',
      note: params.note,
      user_id: params.userId
    })
  });

  const data = await res.json();
  if (!res.ok || !data.success) {
    const errorMsg = data.resolution_tip
      ? `${data.error}\n\n👉 Solution : ${data.resolution_tip}`
      : (data.error || 'Erreur lors de l’envoi du virement PayPal Payouts.');
    throw new Error(errorMsg);
  }
  return data;
}
