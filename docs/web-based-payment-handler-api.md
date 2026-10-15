# Web-based Payment Handler API (W3C Working Draft 30 September 2026)

**Source**: [W3C Working Draft 30 September 2026](https://www.w3.org/TR/2026/WD-web-based-payment-handler-20260930/)  
**Document status**: Working Draft (Web Payments Working Group)  
**Stored for**: CERTIFIED Pay - Future Architecture & Web Payment Standards Integration

---

## 1. Executive Summary & Architectural Overview

The **Web-based Payment Handler API** enables web applications (such as CERTIFIED Pay) to act as native payment handlers in the browser. When a merchant site calls `PaymentRequest.show()`, the browser can discover, invoke, and delegate payment execution to our Service Worker.

### Core Primitives & Lifecycle

1. **Registration & Management (`PaymentManager`)**:
   - Extended on `ServiceWorkerRegistration.paymentManager`.
   - `userHint`: Hint string (e.g. `**** 1234` or `Compte Certifié CR-8842`).
   - `enableDelegations(["shippingAddress", "payerName", "payerPhone", "payerEmail"])`: Declares delegable capabilities.

2. **Pre-flight Availability Check (`canmakepayment`)**:
   - `oncanmakepayment` in `ServiceWorkerGlobalScope`.
   - `CanMakePaymentEvent.respondWith(Promise<boolean>)`.
   - Fired when a merchant checks `PaymentRequest.canMakePayment()`.

3. **Invocation (`paymentrequest`)**:
   - `onpaymentrequest` in `ServiceWorkerGlobalScope`.
   - `PaymentRequestEvent` contains:
     - `topOrigin`, `paymentRequestOrigin`, `paymentRequestId`
     - `methodData` (matching payment methods accepted by merchant and supported by handler)
     - `total`, `modifiers`, `paymentOptions`, `shippingOptions`
   - Methods:
     - `openWindow(url)`: Opens an interactive modal/window for user confirmation or PIN/biometric authentication.
     - `changePaymentMethod(methodName, methodDetails)`: Updates totals dynamically (e.g., FX calculation, fee exemption).
     - `changeShippingAddress(address)`: Re-calculates shipping/taxes.
     - `changeShippingOption(option)`: Adjusts shipping selection.
     - `respondWith(Promise<PaymentHandlerResponse>)`: Fulfills the transaction with cryptographic proof, reference, or payment payload.

4. **Response Structure (`PaymentHandlerResponse`)**:
   - `methodName`: The payment identifier selected (e.g. `https://certified.app/pay` or standard URL/token identifier).
   - `details`: JSON-serializable payload (e.g., transfer hash, ledger transaction ID, receipt reference, token).
   - Optional: `payerName`, `payerEmail`, `payerPhone`, `shippingAddress`, `shippingOption`.

---

## 2. Complete Specification Text

```
Web-based Payment Handler API
W3C Working Draft 30 September 2026

More details about this document
This version:
https://www.w3.org/TR/2026/WD-web-based-payment-handler-20260930/
Latest published version:
https://www.w3.org/TR/web-based-payment-handler/
Latest editor's draft:
https://w3c.github.io/web-based-payment-handler/
History:
https://www.w3.org/standards/history/web-based-payment-handler/
Commit history
Test suite:
https://wpt.live/payment-handler/
Editors:
Ian Jacobs (W3C)
Jinho Bang (Invited Expert)
Stephen McGruer (Google)
Former editors:
Andre Lyver (Shopify)
Tommy Thorsen (Opera)
Adam Roach (Mozilla)
Rouslan Solomakhin (Google)
Adrian Hope-Bailie (Coil)
Feedback:
GitHub w3c/web-based-payment-handler (pull requests, new issue, open issues)
Copyright © 2026 World Wide Web Consortium. W3C® liability, trademark and permissive document license rules apply.

Abstract
This specification defines capabilities that enable Web applications to handle requests for payment.

Status of This Document
This section describes the status of this document at the time of its publication. A list of current W3C publications and the latest revision of this technical report can be found in the W3C standards and drafts index.

The Web Payments Working Group maintains a list of all bug reports that the group has not yet addressed. This draft highlights some of the pending issues that are still to be discussed in the working group. No decision has been taken on the outcome of these issues including whether they are valid. Pull requests with proposed specification text for outstanding issues are strongly encouraged.

This document was published by the Web Payments Working Group as a Working Draft using the Recommendation track.

Publication as a Working Draft does not imply endorsement by W3C and its Members.

This is a draft document and may be updated, replaced, or obsoleted by other documents at any time. It is inappropriate to cite this document as other than a work in progress.

This document was produced by a group operating under the W3C Patent Policy. W3C maintains a public list of any patent disclosures made in connection with the deliverables of the group; that page also includes instructions for disclosing a patent. An individual who has actual knowledge of a patent that the individual believes contains Essential Claim(s) must disclose the information in accordance with section 6 of the W3C Patent Policy.

This document is governed by the 18 August 2025 W3C Process Document.

Table of Contents
Abstract
Status of This Document
1. Introduction
2. Overview
2.1 Handling a Payment Request
2.2 Relation to Other Types of Payment Apps
3. Registration
3.1 Just-in-time registration
4. Management
4.1 Extension to the ServiceWorkerRegistration interface
4.2 PaymentManager interface
4.2.1 userHint attribute
4.2.2 enableDelegations() method
4.3 PaymentDelegation enum
5. Can make payment
5.1 Extension to ServiceWorkerGlobalScope
5.1.1 oncanmakepayment attribute
5.2 The CanMakePaymentEvent
5.2.1 respondWith() method
5.3 Handling a CanMakePaymentEvent
5.4 Example of handling the CanMakePaymentEvent
5.5 Filtering of Payment Handlers
6. Invocation
6.1 Extension to ServiceWorkerGlobalScope
6.1.1 onpaymentrequest attribute
6.2 The PaymentRequestDetailsUpdate
6.2.1 error member
6.2.2 total member
6.2.3 modifiers member
6.2.4 shippingOptions member
6.2.5 paymentMethodErrors member
6.2.6 shippingAddressErrors member
6.3 The PaymentRequestEvent
6.3.1 topOrigin attribute
6.3.2 paymentRequestOrigin attribute
6.3.3 paymentRequestId attribute
6.3.4 methodData attribute
6.3.5 total attribute
6.3.6 modifiers attribute
6.3.7 paymentOptions attribute
6.3.8 shippingOptions attribute
6.3.9 openWindow() method
6.3.10 changePaymentMethod() method
6.3.11 changeShippingAddress() method
6.3.12 changeShippingOption() method
6.3.13 respondWith() method
6.3.14 PaymentRequestEventInit dictionary
6.3.15 MethodData Population Algorithm
6.3.16 Modifiers Population Algorithm
6.4 Internal Slots
6.5 Handling a PaymentRequestEvent
7. Windows
7.1 Open Window Algorithm
7.2 Example of handling the PaymentRequestEvent
8. Response
8.1 PaymentHandlerResponse dictionary
8.1.1 methodName attribute
8.1.2 details attribute
8.1.3 payerName attribute
8.1.4 payerEmail attribute
8.1.5 payerPhone attribute
8.1.6 shippingAddress attribute
8.1.7 shippingOption attribute
8.2 Change Payment Method Algorithm
8.3 Change Payment Details Algorithm
8.4 Respond to PaymentRequest Algorithm
8.5 Payment App Failure Algorithm
9. Security and Privacy Considerations
9.1 Addresses
9.2 Information about the User Environment
9.3 User Consent to Install a Payment Handler
9.4 User Consent before Payment
9.5 User Awareness about Sharing Data Cross-Origin
9.6 Secure Communications
9.7 Authorized Payment Apps
9.8 Supported Origin
9.9 Data Validation
9.10 Private Browsing Mode
10. Payment Handler Display Considerations
11. Dependencies
12. Conformance
A. IDL Index
B. References
B.1 Normative references
B.2 Informative references

1. Introduction
This section is non-normative.

This specification defines a number of new features to allow web applications to handle requests for payments on behalf of users:

- An origin-based permission to handle payment request events.
- A payment request event type (PaymentRequestEvent). A web-based payment handler is an event handler for the PaymentRequestEvent.
- An extension to the service worker registration interface (PaymentManager) to manage properties of web-based payment handlers.
- A mechanism to respond to the PaymentRequestEvent.

Note: This specification does not address how software built with operating-system specific mechanisms (i.e., "native apps") handle payment requests.

2. Overview
Flow:
1. An origin requests permission from the user to handle payment requests for a set of supported payment methods.
2. Web-based payment handlers are defined in service worker code.
3. When the merchant (or other payee) calls the [payment-request] method canMakePayment() or show(), the user agent computes a list of candidate web-based payment handlers.
4. The user agent displays a set of choices to the user: candidate payment handlers.
5. When the user selects a web-based payment handler, the user agent fires a PaymentRequestEvent in the service worker for the selected payment handler.
6. Once activated, the web-based payment handler performs whatever steps are necessary to handle the payment request, and return an appropriate payment response to the payee (using openWindow() if user interaction is needed).
7. The user agent receives a response asynchronously once the web-based payment handler has finished handling the request.

2.1 Handling a Payment Request
A Web-based payment handler is a Web application based payment handler.
Some payment methods return payment credentials directly. Other methods (such as crypto-currency or credit transfers) initiate settlement and return a payment reference or endpoint URL.

2.2 Relation to Other Types of Payment Apps
Web-based Payment Handler API is specifically for Web applications.

3. Registration
3.1 Just-in-time registration
If a web-based payment handler is not registered when a merchant invokes show(), a user agent may allow just-in-time registration derived from the payment method manifest found through the URL-based payment identifier.

4. Management
4.1 Extension to ServiceWorkerRegistration
WebIDL:
partial interface ServiceWorkerRegistration {
  [SameObject] readonly attribute PaymentManager paymentManager;
};

4.2 PaymentManager interface
[SecureContext, Exposed=(Window)]
interface PaymentManager {
  attribute DOMString userHint;
  Promise<undefined> enableDelegations(sequence<PaymentDelegation> delegations);
};

4.3 PaymentDelegation enum
enum PaymentDelegation {
  "shippingAddress",
  "payerName",
  "payerPhone",
  "payerEmail"
};

5. Can make payment
5.1 Extension to ServiceWorkerGlobalScope
partial interface ServiceWorkerGlobalScope {
  attribute EventHandler oncanmakepayment;
};

5.2 The CanMakePaymentEvent
[Exposed=ServiceWorker]
interface CanMakePaymentEvent : ExtendableEvent {
  constructor(DOMString type);
  undefined respondWith(Promise<boolean> canMakePaymentResponse);
};

5.4 Example of handling the CanMakePaymentEvent
self.addEventListener("canmakepayment", function(e) {
  e.respondWith(new Promise(function(resolve, reject) {
    resolve(true);
  }));
});

6. Invocation
6.1 Extension to ServiceWorkerGlobalScope
partial interface ServiceWorkerGlobalScope {
  attribute EventHandler onpaymentrequest;
};

6.2 The PaymentRequestDetailsUpdate
dictionary PaymentRequestDetailsUpdate {
  DOMString error;
  PaymentCurrencyAmount total;
  sequence<PaymentDetailsModifier> modifiers;
  sequence<PaymentShippingOption> shippingOptions;
  object paymentMethodErrors;
  AddressErrors shippingAddressErrors;
};

6.3 The PaymentRequestEvent
[Exposed=ServiceWorker]
interface PaymentRequestEvent : ExtendableEvent {
  constructor(DOMString type, optional PaymentRequestEventInit eventInitDict = {});
  readonly attribute USVString topOrigin;
  readonly attribute USVString paymentRequestOrigin;
  readonly attribute DOMString paymentRequestId;
  readonly attribute FrozenArray<PaymentMethodData> methodData;
  readonly attribute object total;
  readonly attribute FrozenArray<PaymentDetailsModifier> modifiers;
  readonly attribute object? paymentOptions;
  readonly attribute FrozenArray<PaymentShippingOption>? shippingOptions;
  Promise<WindowClient?> openWindow(USVString url);
  Promise<PaymentRequestDetailsUpdate?> changePaymentMethod(DOMString methodName, optional object? methodDetails = null);
  Promise<PaymentRequestDetailsUpdate?> changeShippingAddress(optional AddressInit shippingAddress = {});
  Promise<PaymentRequestDetailsUpdate?> changeShippingOption(DOMString shippingOption);
  undefined respondWith(Promise<PaymentHandlerResponse> handlerResponsePromise);
};

6.3.14 PaymentRequestEventInit dictionary
dictionary PaymentRequestEventInit : ExtendableEventInit {
  USVString topOrigin;
  USVString paymentRequestOrigin;
  DOMString paymentRequestId;
  sequence<PaymentMethodData> methodData;
  PaymentCurrencyAmount total;
  sequence<PaymentDetailsModifier> modifiers;
  PaymentOptions paymentOptions;
  sequence<PaymentShippingOption> shippingOptions;
};

7. Windows
A Web-based payment handler that requires visual display and user interaction may call openWindow() to display a page to the user.

Example:
self.addEventListener("paymentrequest", e => {
  e.respondWith((async() => {
    const windowClient = await e.openWindow("payment_ui.html");
    windowClient.postMessage({
      total: e.total,
      modifiers: e.modifiers
    });
    return await getPaymentResponseFromWindow();
  })());
});

8. Response
8.1 PaymentHandlerResponse dictionary
dictionary PaymentHandlerResponse {
  DOMString methodName;
  object details;
  DOMString? payerName;
  DOMString? payerEmail;
  DOMString? payerPhone;
  AddressInit shippingAddress;
  DOMString? shippingOption;
};

9. Security and Privacy Considerations
- Addresses and user environment protection
- User consent before payment and origin transparency
- Secure communications over HTTPS / Service Workers
- Authorized payment apps verified via payment method manifests
- Private browsing mode constraints (CanMakePaymentEvent suppressed)
```

---

## 3. Potential Application to CERTIFIED Pay (For Future Implementation)

When ready to implement in future steps:
- Register `CERTIFIED Pay` as an official browser payment handler via its Service Worker.
- Declare supported method identifiers (e.g., `https://certified.app/pay` or `https://ais-dev-o3ecaqxcfbt2wy2j65ggr4-230526992573.europe-west3.run.app/pay`).
- Support zero-fee instant P2P settlement directly from any merchant website calling `new PaymentRequest(...)`.
- Utilize `openWindow()` to trigger CERTIFIED Pay's secure biometric / PIN authentication and cryptographic receipt signing (`SHA-256`).
- Return a `PaymentHandlerResponse` containing the immutable transaction ID and sealed receipt payload.
