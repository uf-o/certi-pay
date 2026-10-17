# Payment protocol documentation archive

This directory pins the upstream source repositories used to design and implement CERTI-PAY's payment interoperability layer. The upstream projects are included as Git submodules so their full documentation, specifications, API definitions, and source context can be retrieved without copying copyrighted upstream material into this repository's own commit history.

## Retrieve the complete source trees

Clone CERTI-PAY including all documentation sources:

```bash
git clone --recurse-submodules https://github.com/uf-o/certi-pay.git
```

If you already cloned the repository:

```bash
git submodule update --init --recursive
```

The submodules are pinned to specific upstream commits for reproducibility. To update them later, review upstream changes and deliberately advance each submodule pointer.

## Included sources

| Path | Upstream source | Contents |
| --- | --- | --- |
| `vendor/rafiki/` | https://github.com/interledger/rafiki | Rafiki implementation, API documentation, architecture and local development materials. Includes backend/auth services, Interledger connector, Open Payments integration and TigerBeetle accounting integration. |
| `vendor/interledger-rfcs/` | https://github.com/interledger/rfcs | Interledger architecture and protocol RFCs, including ILPv4 Prepare/Fulfill/Reject packet lifecycle, ILP addressing, SPSP, STREAM, and related protocol specifications. |
| `vendor/open-payments-specifications/` | https://github.com/interledger/open-payments-specifications | OpenAPI specifications for wallet-address, resource and authorization APIs used by Open Payments. |
| `vendor/tigerbeetle/` | https://github.com/tigerbeetle/tigerbeetle | TigerBeetle accounting database source and documentation, including architecture and operational guidance. |

## Key online documentation entry points

- Interledger developer getting started: https://interledger.org/developers/get-started/
- The Interledger Universe (ecosystem overview): https://interledger.org/blog/interledger-universe/
- ILPv4 specification: https://interledger.org/developers/rfcs/interledger-protocol/
- Rafiki docs: https://rafiki.dev/
- Rafiki API reference: https://docs.rafiki.com/reference/welcome
- Rafiki architecture: https://rafiki.dev/v1-beta/resources/architecture/
- Interledger developer portal: https://interledger.org/tech/dev-portal/
- Interledger architecture: https://interledger.org/developers/rfcs/interledger-architecture/
- Open Payments documentation: https://openpayments.dev/
- GNAP specification: https://datatracker.ietf.org/doc/html/draft-ietf-gnap-core-protocol
- Payment Pointer overview and specification links: https://paymentpointers.org/
- TigerBeetle documentation: https://docs.tigerbeetle.com/

## Internal architecture research

- [Interledger Universe and proposed Cameroon mobile-money bridge](interledger-universe-and-cameroon-bridge.md) — internal design notes covering the proposed CERTI-PAY ledger/Rafiki/TigerBeetle/ILP architecture, ILPv4 packet flow, Payment Pointers, Open Payments/GNAP, a potential MTN MoMo/Orange Money payout path, and required validation gates. This is documentation only and is not linked from the app's UI.

## Implementation notes

- Read the upstream licenses and deployment guidance before incorporating code or documentation into CERTI-PAY.
- Rafiki is designed for account-servicing entities operating under applicable financial regulation; review its current official requirements before production use.
- ILP provides packet routing and interoperability; it does not by itself create redeemable funds or guarantee settlement between arbitrary currencies.
- A mobile-money payout requires a real supported provider/API integration, liquidity and settlement arrangements, and applicable onboarding/compliance. ILP does not automatically enable access to MTN MoMo, Orange Money, banks, remittance services, or other rails.
- Keep implementation decisions aligned with the pinned specifications and add integration tests for Prepare expiry, Fulfill validation, Reject handling, authorization grants, idempotency, accounting consistency, and webhook processing.
