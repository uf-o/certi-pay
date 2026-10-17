# Interledger Universe and CERTI-PAY bridge architecture notes

> Internal engineering reference for CERTI-PAY. This file belongs to `docs/` and is not an application screen or user-facing feature.

## Official sources reviewed

1. **Interledger developer getting-started and protocol overview** — https://interledger.org/developers/get-started/
   - Describes Interledger as an open protocol suite for moving value across independent payment networks.
   - Defines sender, connector/router, and receiver roles; multi-hop routing; ILPv4 packet types Prepare, Fulfill, and Reject; the four-layer stack (application, transport, Interledger, link); and the relationship to STREAM, SPSP, Open Payments, and settlement.
   - Explains that ILP packet routing does not itself settle the underlying balances; peers manage liquidity and settlement arrangements.
2. **The Interledger Universe** — https://interledger.org/blog/interledger-universe/
   - Broad ecosystem explanation of the stack, settlement, links (BTP and ILP-over-HTTP), ILPv4's two-phase transfer, ILP addresses, Payment Pointers, STREAM, SPSP, Open Payments, GNAP, and Rafiki.
   - Clarifies that Rafiki is reference software, not a wallet, payment network, or turnkey payout service. It is intended to help account-servicing entities integrate Interledger.
3. **Interledger Protocol V4 specification** — https://interledger.org/developers/rfcs/interledger-protocol/
   - Normative technical reference for ILPv4 packet structure and semantics. Implementations must follow the current specification rather than treating the overview as an API recipe.

## Proposed CERTI-PAY architecture (design hypothesis)

The following is the proposed integration model to investigate, not a claim that the external mobile-money rails are already connected.

```text
CERTI-PAY infrastructure
+----------------------------------+       +----------------------------------+
| CERTI-PAY application/API        |       | Internal ledger                   |
| API, webhooks, business rules    |<----->| Postgres/MySQL or chosen ledger   |
+----------------+-----------------+       +----------------+-----------------+
                 | Admin/API integration                  | controlled balance sync
                 v                                        v
+-------------------------------------------------------------------------------+
| Rafiki                                                                       |
| +----------------------+ +----------------------+ +------------------------+ |
| | Auth / GNAP grants   | | Backend / Open       | | TigerBeetle accounting | |
| | and client keys      | | Payments / connector | | for Rafiki's ledger    | |
| +----------------------+ +----------------------+ +------------------------+ |
+-----------------------------------+-------------------------------------------+
                                    |
                             ILPv4 / STREAM packets
                                    |
                                    v
                     +-------------------------------+
                     | Peered ILP connectors/routers |
                     | routing, liquidity, FX terms  |
                     +---------------+---------------+
                                     |
                         separately integrated payout rail
                                     |
                                     v
                    +-----------------------------------+
                    | MTN MoMo / Orange Money / other   |
                    | supported provider or payout API  |
                    +-----------------------------------+
```

### Component responsibilities

- **CERTI-PAY application and ledger:** Own the app's user accounts, business rules, and authoritative internal balances. Define exactly how balances are reserved, debited, credited, reconciled, and reversed. Do not treat a UI balance as proof of external funds.
- **Rafiki Auth:** Provides the authorization service and GNAP-based access grants used in Open Payments flows.
- **Rafiki Backend:** Implements Open Payments resources and Interledger connectivity, and exposes administrative integration surfaces. Use the current official API/schema and deployed version; do not assume a GraphQL endpoint or operation without verifying it against that version's documentation.
- **TigerBeetle:** Maintains Rafiki's accounting records for its own ledger operations. It does not automatically become the authoritative database for CERTI-PAY's separate internal balances. Design and test reconciliation between ledgers explicitly.
- **ILP connectors/routers:** Forward ILP packets across peers. A connector may offer exchange or routing, but its liquidity, rates, fees, credit limits, uptime, and payout rails are commercial/technical facts to verify with that operator.
- **Mobile-money payout integration:** MTN MoMo and Orange Money require a real supported provider/API connection and applicable onboarding, authorization, liquidity, and settlement arrangements. ILP alone does not make a provider reachable or create a payout entitlement.

## Open Payments and Payment Pointers

- A Payment Pointer commonly has a form such as `$wallet.example/alice`; it resolves to HTTPS metadata according to the Payment Pointer specification. It is not itself an ILP address and does not automatically provide access to a user's funds.
- Open Payments provides interoperable APIs for account access and payment flows. Its resource model includes incoming payments, quotes, and outgoing payments, with authorization governed by GNAP.
- A JSON object containing fields such as `publicName`, `assetCode`, `assetScale`, `authServer`, `resourceServer`, and `supportedMethods` should be treated only as a conceptual sketch unless validated against the exact Payment Pointer/Open Payments schema. Do not publish it as a standards-compliant manifest without schema validation.
- Use real HTTPS domains, keys, authorization grants, resource identifiers, and API schemas in an implementation. Never put private keys, shared secrets, or user authorization tokens in public metadata.

## ILPv4 packet lifecycle

1. **Prepare:** Requests forwarding of a packet with an amount, destination, execution condition, and expiry. Intermediate connectors apply their liquidity/routing rules and may adjust amount and expiry according to the protocol.
2. **Fulfill:** Carries the fulfillment that satisfies the condition; connectors validate it and relay success according to the protocol.
3. **Reject:** Reports failure and its code/data; the sender must handle failures and expiry safely.

A larger transfer may comprise multiple packets. Avoid describing ILP as simply “thousands of cryptographic packets” in all cases: packetization and amounts depend on the transport and implementation. STREAM provides higher-level transport features such as bidirectional money/data streams, flow control, encryption, and exchange-rate-aware amount handling.

## Candidate mobile-money bridge flow

This is a future integration path, subject to provider and regulatory validation:

1. The user requests a transfer from an eligible CERTI-PAY balance to a supported external destination.
2. CERTI-PAY validates identity/permissions, available balance, transaction limits, destination, fraud controls, and applicable policy.
3. The system obtains an actual quote from a connected provider or peer, including fees, FX, expiry, and the amount expected at the destination.
4. The user or authorized business workflow confirms the quote. CERTI-PAY records an idempotent transfer intent and reserves funds in its own ledger.
5. Open Payments/Rafiki and a real peered connector execute the supported Interledger leg, where applicable.
6. A separately integrated payout provider executes the mobile-money payout only if its API and account support the destination. The service verifies signed/authenticated callbacks or polls status, handles duplicates and timeouts, and reconciles both ledgers.
7. On final success, finalize the internal debit; on confirmed failure, release the reservation; for unknown outcomes, keep the transfer pending and reconcile before retrying.

### Important limitations and validation gates

- **No guaranteed permissionless cash-out:** ILP is an interoperability protocol, not a guarantee of unrestricted access to MTN MoMo, Orange Money, banks, Western Union, Wafacash, Eversend, NotchPay, Chimoney, or any other rail. Each connection must be confirmed and supported.
- **No assumed direct bilateral-free settlement:** A route may require peer relationships, credit/liquidity limits, settlement arrangements, provider contracts, credentials, or regulated account-servicing entities. ILP does not remove applicable laws or provider requirements.
- **No invented endpoints:** Example domains such as `courtier-interledger.net` and example request fields like `sourceAccount`, `destinationPointer`, `currency`, or `status: COMPLETED` are illustrative only. They are not a documented generic ILP/Rafiki payout API. Use the actual provider's documented endpoints and the pinned Open Payments/Rafiki schemas.
- **Quote and payment resources are distinct:** An outgoing payment should follow the current Open Payments API lifecycle and authorization requirements; do not substitute a custom POST to an arbitrary connector for a valid quote/payment workflow.
- **Accounting consistency:** Use idempotency, durable state transitions, reconciliation jobs, audit records, limits, fraud monitoring, and explicit handling for delayed/duplicate webhooks and ambiguous provider outcomes.
- **Production gate:** Confirm applicable Cameroon/CEMAC payment-services, AML/KYC, consumer-protection, FX, data-protection, and provider requirements with qualified compliance/legal stakeholders before enabling real-value transfers.

## Engineering follow-up checklist

- [ ] Pin and review the current ILPv4, STREAM, Payment Pointer, Open Payments, and GNAP specifications.
- [ ] Select a compatible Rafiki release and validate its documented configuration, Auth/Backend APIs, and administrative schema.
- [ ] Decide which system is authoritative for CERTI-PAY balances and define a ledger reconciliation contract.
- [ ] Prototype only in a sandbox/test environment with test balances and fake payout rails.
- [ ] Identify actual mobile-money or payment-provider APIs available for Cameroon and obtain their official integration requirements.
- [ ] Add integration tests for Prepare expiry, Fulfill verification, Reject handling, duplicate requests/webhooks, quote expiry, idempotency, ledger reconciliation, and provider timeouts.
- [ ] Keep this research documentation internal under `docs/`; do not expose it through application navigation, client bundles, or public API endpoints.
