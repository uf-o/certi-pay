# Architecture Interledger Protocol (ILPv4), Open Payments & Rafiki

Ce document constitue la référence technique interne et l'analyse exhaustive des spécifications officielles d'**Interledger Protocol (ILP)**, de l'écosystème **Interledger Universe**, du standard **Open Payments API** et du moteur de référence **Rafiki**. Il est enregistré de manière non visible pour la gouvernance technique de l'application CERTIFIED PAY.

**Sources analysées :**
- [Interledger Developers: Get Started](https://interledger.org/developers/get-started/)
- [Interledger Universe & Architecture Specs](https://interledger.org/blog/interledger-universe/)
- [Interledger Protocol V4 (ILPv4) RFC](https://interledger.org/developers/rfcs/interledger-protocol/)
- Spécifications Open Payments & Architecture Rafiki / TigerBeetle

---

## 1. Vue d'Ensemble & Métaphore Fondatrice : L'Internet de la Valeur

L'**Interledger Protocol (ILP)** est à l'argent ce que le protocole **IP (Internet Protocol)** est aux données :
- **IP** relie des réseaux hétérogènes (Ethernet, Wi-Fi, fibre, 4G/5G) sans se soucier du contenu des paquets.
- **ILP** relie des registres financiers incompatibles (banques traditionnelles, blockchains, portefeuilles Mobile Money, monnaies virtuelles d'applications) sans imposer de monnaie unique ni de banque centrale.

L'interopérabilité s'effectue via un réseau décentralisé de nœuds indépendants appelés **Connecteurs ILP (ou Routers)** agissant comme des courtiers de change et de liquidités.

---

## 2. Schéma Architectural de l'Infrastructure

```
+---------------------------------------------------------------------------------------+
|                                  VOTRE INFRASTRUCTURE                                 |
|  +---------------------------+                +------------------------------------+  |
|  | Votre Application Maison  |                |   Votre Livre de Comptes Interne   |  |
|  | (API / Webhooks No-Code)  |                | (Postgres/MySQL ou Solde Utilisateur) |  |
|  +---------------------------+                +------------------------------------+  |
|                │                                                 │                    |
|                │ (GraphQL Admin API)                             │ (Sync de Comptes)  |
|                ▼                                                 ▼                    |
|  +---------------------------------------------------------------------------------+  |
|  |                                     RAFIKI                                      |  |
|  |  +------------------------+  +------------------------+  +--------------------+ |  |
|  |  |      Auth Service      |  |     Backend Service    |  |   TigerBeetle DB   | |  |
|  |  |  (GNAP Grants / Keys)  |  |   (Open Payments API)  |  | (Compte de Transit)| |  |
|  |  +------------------------+  +------------------------+  +--------------------+ |  |
|  |               │                              │                                  |  |
|  +───────────────┼──────────────────────────────┼──────────────────────────────────+  |
|                  │                              │                                     |
|                  │                              │ (Paquets ILPv4 STREAM)              |
|                  ▼                              ▼                                     |
|        [ Internet (HTTPS) ]           [ Connecteurs / Routers ILP (Courtiers) ]       |
|                                                 │                                     |
|                                                 ▼ (Liquidités locales XAF)            |
|                                        [ Réseaux MTN MoMo / Orange Money ]            |
+---------------------------------------------------------------------------------------+
```

---

## 3. Les Trois Piliers du Protocole ILPv4

### 3.1. Découpage en Micro-Paquets & Atomicité
Pour éviter les risques de contrepartie importants lors de transferts inter-systèmes, ILPv4 découpe les transactions en flux de micro-paquets (streaming de paiements). Si un routeur ou une connexion fait défaut, seule une fraction infime de centime est momentanément immobilisée, jamais le capital global.

### 3.2. Les Trois Types de Paquets ILPv4
1. **Prepare Packet** :
   - Contient le montant, l'adresse du destinataire, un hachage cryptographique de condition SHA-256 (`Execution-Condition`) et un timestamp d'expiration (`Expiry`).
   - Bloque temporairement les fonds dans le compte de transit du pair émetteur.
2. **Fulfill Packet** :
   - Renvoyé par le récepteur dès réception du Prepare valide.
   - Contient la pré-image cryptographique secrète de 32 octets (`Fulfillment`).
   - La concordance `SHA-256(Fulfillment) == Execution-Condition` déclenche immédiatement et de façon irréversible le débit/crédit définitif en cascade le long de tous les connecteurs intermédiaires.
3. **Reject Packet** :
   - Émis si un connecteur intermédiaire ne dispose pas de route, si le délai a expiré ou si la pré-image est erronée.
   - Annule sans pénalité le blocage et restitue instantanément les fonds dans le registre d'origine.

### 3.3. Couche Transport : STREAM (Streaming Transfer Protocol)
- Équivalent financier de TCP pour l'ILP.
- Multiplexe le transport bidirectionnel de monnaie et de données sécurisées.
- Gère la découverte dynamique du taux de change optimal et le contrôle de congestion (détermination de la taille optimale de chaque paquet).

---

## 4. Spécification Open Payments & Payment Pointers

### 4.1. Le Payment Pointer
Le Payment Pointer est un identifiant universel standardisé pour les comptes financiers, formaté sous la forme :
`$votre-appli.cm/user/paul`

Le client résout automatiquement cet identifiant en requête HTTPS standard :
`https://votre-appli.cm/user/paul` avec en-tête `Accept: application/json`.

### 4.2. Manifeste Standardisé de Compte (Wallet Document)
```json
{
  "id": "https://votre-appli.cm/user/paul",
  "publicName": "Paul Eto'o",
  "assetCode": "XAF",
  "assetScale": 0,
  "authServer": "https://votre-appli.cm/auth",
  "resourceServer": "https://votre-appli.cm",
  "supportedMethods": [
    "https://interledger.org"
  ]
}
```

### 4.3. Les Trois Ressources RESTful d'Open Payments
1. **Incoming Payments (`POST /incoming-payments`)** :
   - Émission d'une attente de paiement par le bénéficiaire (facture numérique ou réquisition de don).
2. **Quotes (`POST /quotes`)** :
   - Négociation d'une tarification ferme et chiffrée entre les devises source et destinataire, incluant la marge des courtiers ILP.
3. **Outgoing Payments (`POST /outgoing-payments`)** :
   - Autorisation et engagement définitif du virement adossé à la `Quote` validée.

### 4.4. Sécurité : Protocole GNAP (RFC 9635)
- Remplace OAuth 2.0 pour les protocoles bancaires ouverts.
- Utilise la cryptographie asymétrique (signatures Ed25519 ou ECDSA) sur chaque requête HTTP.
- Négocie des droits d'accès granulaires (ex: "autorisé à débiter jusqu'à 10 000 XAF pour cette transaction unique") sans jamais transmettre de secrets partagés ni de mots de passe.

---

## 5. Composants de l'Architecture Rafiki

**Rafiki** est l'implémentation logicielle open-source de référence maintenue par l'Interledger Foundation.

1. **Rafiki Auth (`auth`)** :
   - Serveur d'autorisation conforme à GNAP.
   - Gère le consentement de l'utilisateur, vérifie la clé publique de l'application cliente et délivre des jetons d'accès éphémères signés.
2. **Rafiki Backend (`backend`)** :
   - Cœur exécutif : routeur ILPv4 et implémentation de l'API REST Open Payments.
   - Expose une API d'administration interne en GraphQL pour orchestrer les comptes, les paires de devises, les limites de crédit et les pairs connecteurs.
3. **TigerBeetle Engine** :
   - Système de base de données financière OLTP haute performance spécialisé dans la comptabilité à double entrée.
   - Maintient l'isolation des comptes de transit en temps réel avec un débit de plusieurs dizaines de milliers de transactions par seconde et une résilience totale aux corruptions de stockage.

---

## 6. Passerelle de Courtage Digital & Off-Ramp Mobile Money (Cameroun / XAF)

### 6.1. Workflow d'Exécution sans Accord Centralisé Direct
Lorsqu'un utilisateur initie la conversion de ses unités vers Orange Money ou MTN MoMo :
1. **Ordre sortant** : L'application génère un `Outgoing Payment` ILP vers le connecteur de courtage.
2. **Routage de liquidités** : Le courtier ILP vérifie la liquidité disponible et accepte les micro-paquets ILP.
3. **Paiement local** : Le courtier, relié à des rails d'infrastructure locaux ou régionaux (Eversend, Chimoney, NotchPay), déclenche instantanément le virement fiduciaire XAF vers le numéro Mobile Money du destinataire.
4. **Finalité & Reçu** : Dès réception du `Fulfill` ILP, le livre de comptes interne valide la transaction avec un reçu cryptographique infalsifiable.

---

## 7. Statut & Intégration dans CERTIFIED PAY

- **Statut de cette documentation** : Archivée et indexée dans le référentiel d'architecture système (`/docs/interledger-protocol-architecture.md` et `/src/data/interledger-specs.json`).
- **Visibilité IHM** : Non visible sur les interfaces utilisateurs conformément à la consigne (aucune pollution visuelle ni modification des onglets applicatifs).
- **Compatibilité** : Alignée sur l'infrastructure ACID existante, les transactions certifiées et la compatibilité W3C Web Payments.
