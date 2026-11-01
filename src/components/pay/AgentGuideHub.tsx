import React from 'react';
import { useApp } from '../../context/AppContext.js';
import {
  BookOpen, Wallet, ArrowDownToLine, ArrowUpFromLine,
  Send, QrCode, Link2, RefreshCw, Receipt, Users, Gift, ShieldCheck,
  AlertTriangle, MapPin, Banknote, IdCard
} from 'lucide-react';

const Section: React.FC<{icon:React.ElementType;title:string;children:React.ReactNode}> = ({icon:Icon,title,children}) => (
  <section className="bg-white border border-[#E2E8F0] p-4 sm:p-5 space-y-3">
    <div className="flex items-center gap-3">
      <div className="w-9 h-9 shrink-0 bg-[#EFF6FF] border border-[#BFDBFE] flex items-center justify-center"><Icon className="w-4 h-4 text-[#2563EB]"/></div>
      <h3 className="font-display font-black text-sm sm:text-base uppercase text-[#0F172A]">{title}</h3>
    </div>
    <div className="text-xs sm:text-sm text-[#475569] leading-relaxed space-y-2">{children}</div>
  </section>
);

export const AgentGuideHub: React.FC = () => {
  const { language, setPayTab } = useApp() as any;
  const fr = language === 'fr';
  return (
    <div className="max-w-5xl mx-auto space-y-5 font-mono">
      <header className="bg-[#0F172A] text-white p-5 sm:p-7 space-y-3">
        <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-sky-300 font-black"><BookOpen className="w-4 h-4"/> CERTI-PAY • AGENTS</div>
        <h2 className="font-display font-black text-2xl sm:text-3xl uppercase tracking-tight">{fr?'Guide pratique des agents Mobile Money':'Mobile Money Agent Guide'}</h2>
        <p className="text-xs sm:text-sm text-slate-300 max-w-3xl">{fr?'Comprendre les services CERTI-PAY, servir les clients et gérer correctement les opérations de cash-in, cash-out et transfert.':'Understand CERTI-PAY services, serve customers, and correctly handle cash-in, cash-out and transfers.'}</p>
        <div className="flex flex-wrap gap-2 pt-1">
          <button onClick={()=>setPayTab('transfer')} className="px-3 py-2 bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-[10px] font-black uppercase">{fr?'Ouvrir les virements':'Open transfers'}</button>
          <button onClick={()=>setPayTab('receive')} className="px-3 py-2 border border-slate-500 hover:bg-slate-800 text-white text-[10px] font-black uppercase">{fr?'Voir mon identifiant':'View my ID'}</button>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <Section icon={ArrowDownToLine} title={fr?'1. Dépôt / Cash-in':'1. Deposit / Cash-in'}>
          <p>{fr?'Le client remet des espèces à l’agent afin de recevoir la valeur correspondante dans son portefeuille CERTI-PAY.':'The customer gives cash to the agent and receives the corresponding value in their CERTI-PAY wallet.'}</p>
          <ol className="list-decimal pl-5 space-y-1">
            <li>{fr?'Compter les espèces avec le client et confirmer le montant.':'Count the cash with the customer and confirm the amount.'}</li>
            <li>{fr?'Demander son identifiant CERTI-PAY exact (@nom ou code utilisateur) et vérifier le nom affiché.':'Ask for the exact CERTI-PAY ID (@username or user code) and verify the displayed name.'}</li>
            <li>{fr?'Ouvrir Virement P2P, rechercher le bénéficiaire, choisir FCFA/XAF et saisir le montant convenu.':'Open P2P Transfer, find the recipient, choose FCFA/XAF and enter the agreed amount.'}</li>
            <li>{fr?'Vérifier une dernière fois le destinataire et le montant, puis confirmer le virement depuis le solde disponible de l’agent.':'Recheck the recipient and amount, then confirm the transfer from the agent’s available balance.'}</li>
            <li>{fr?'Attendre la confirmation dans l’application et remettre le reçu au client.':'Wait for the in-app confirmation and give the receipt to the customer.'}</li>
          </ol>
          <p className="font-bold text-[#0F172A]">{fr?'Le portefeuille de l’agent doit disposer du solde CERTI-PAY nécessaire avant l’opération.':'The agent must have enough CERTI-PAY balance before performing the transaction.'}</p>
        </Section>

        <Section icon={ArrowUpFromLine} title={fr?'2. Retrait / Cash-out':'2. Withdrawal / Cash-out'}>
          <p>{fr?'Le client convertit une partie de son solde CERTI-PAY en espèces remises par l’agent.':'The customer exchanges part of their CERTI-PAY balance for cash paid out by the agent.'}</p>
          <ol className="list-decimal pl-5 space-y-1">
            <li>{fr?'Demander au client d’effectuer un virement P2P vers l’identifiant CERTI-PAY de l’agent.':'Ask the customer to make a P2P transfer to the agent’s CERTI-PAY ID.'}</li>
            <li>{fr?'L’agent ouvre son Grand livre et vérifie que le crédit est réellement visible dans son compte.':'The agent opens the Ledger and verifies that the credit is actually visible in their account.'}</li>
            <li>{fr?'Contrôler le montant, la devise, le nom de l’expéditeur et la référence du reçu.':'Check the amount, currency, sender name and receipt reference.'}</li>
            <li>{fr?'Après confirmation uniquement, compter et remettre les espèces au client.':'Only after confirmation, count and hand the cash to the customer.'}</li>
            <li>{fr?'Conserver le reçu et noter le mouvement dans le suivi de caisse du point.':'Keep the receipt and record the movement in the outlet’s cash log.'}</li>
          </ol>
          <p className="font-bold text-[#0F172A]">{fr?'Ne jamais payer sur la base d’une capture d’écran, d’un SMS ou d’une notification présentée par le client : vérifier le solde et le reçu dans votre propre session.':'Never pay based on a screenshot, SMS or customer-presented notification: verify the balance and receipt in your own session.'}</p>
        </Section>

        <Section icon={Send} title={fr?'3. Transfert entre clients':'3. Customer-to-customer transfer'}>
          <ol className="list-decimal pl-5 space-y-1">
            <li>{fr?'Ouvrir Virement P2P.':'Open P2P Transfer.'}</li>
            <li>{fr?'Rechercher le destinataire avec son nom d’utilisateur ou son code unique.':'Find the recipient using their username or unique code.'}</li>
            <li>{fr?'Vérifier le nom du compte, choisir la devise, saisir le montant et ajouter un motif si nécessaire.':'Verify the account name, choose the currency, enter the amount and add a note if needed.'}</li>
            <li>{fr?'Faire confirmer les détails par le client avant de valider.':'Have the customer confirm the details before submitting.'}</li>
            <li>{fr?'Vérifier le résultat et partager la référence du reçu.':'Check the result and share the receipt reference.'}</li>
          </ol>
        </Section>

        <Section icon={QrCode} title={fr?'4. Recevoir & identifiant':'4. Receive & account ID'}>
          <p>{fr?'Cette page affiche le nom d’utilisateur et le code unique du compte, avec des commandes pour les copier. Communiquez ces identifiants au payeur et vérifiez toujours l’arrivée effective des fonds dans le Grand livre.':'This page displays the account username and unique code with copy controls. Share these details with the payer and always verify that funds arrived in the Ledger.'}</p>
          <button onClick={()=>setPayTab('receive')} className="px-3 py-2 bg-[#EFF6FF] border border-[#BFDBFE] text-[#1D4ED8] text-[10px] font-black uppercase">{fr?'Accéder à Recevoir & ID':'Open Receive & ID'}</button>
        </Section>

        <Section icon={Link2} title={fr?'5. Liens de paiement':'5. Payment links'}>
          <p>{fr?'Créez un lien pour demander un paiement ou transmettre une somme à réclamer. Définissez le montant, la devise et le motif, puis copiez et partagez le lien. Le bénéficiaire ouvre le lien et suit les étapes affichées pour réclamer le paiement.':'Create a link to request a payment or send an amount for someone to claim. Set the amount, currency and note, then copy and share the link. The recipient opens it and follows the displayed claim steps.'}</p>
          <button onClick={()=>setPayTab('payment_link')} className="px-3 py-2 bg-[#EFF6FF] border border-[#BFDBFE] text-[#1D4ED8] text-[10px] font-black uppercase">{fr?'Ouvrir les liens':'Open payment links'}</button>
        </Section>

        <Section icon={RefreshCw} title={fr?'6. Conversion de devises':'6. Currency exchange'}>
          <p>{fr?'La fonction Conversion permet de choisir une devise source, une devise de destination, de consulter le taux/aperçu proposé puis de confirmer si le montant et le solde sont corrects. Vérifiez le taux affiché avant chaque validation.':'The Conversion feature lets you choose source and destination currencies, review the displayed rate/quote, then confirm if the amount and balance are correct. Check the rate before each transaction.'}</p>
          <button onClick={()=>setPayTab('swap')} className="px-3 py-2 bg-[#EFF6FF] border border-[#BFDBFE] text-[#1D4ED8] text-[10px] font-black uppercase">{fr?'Ouvrir la conversion':'Open currency exchange'}</button>
        </Section>

        <Section icon={Receipt} title={fr?'7. Grand livre & reçus':'7. Ledger & receipts'}>
          <p>{fr?'Consultez les mouvements, filtrez les virements et conversions, recherchez une opération par référence ou bénéficiaire et ouvrez le reçu lorsqu’il est disponible. Utilisez le Grand livre comme preuve de contrôle avant de remettre des espèces.':'Review transactions, filter transfers and exchanges, search by reference or recipient, and open a receipt when available. Use the Ledger as your verification record before paying out cash.'}</p>
          <button onClick={()=>setPayTab('history')} className="px-3 py-2 bg-[#EFF6FF] border border-[#BFDBFE] text-[#1D4ED8] text-[10px] font-black uppercase">{fr?'Ouvrir le grand livre':'Open ledger'}</button>
        </Section>

        <Section icon={Wallet} title={fr?'8. Coffre & soldes':'8. Vault & balances'}>
          <p>{fr?'Consultez le profil du titulaire, les soldes multi-devises et les informations du compte. Contrôlez la devise et le solde disponible avant d’accepter une opération.':'Review the account profile, multi-currency balances and account information. Check the currency and available balance before accepting a transaction.'}</p>
          <button onClick={()=>setPayTab('profile')} className="px-3 py-2 bg-[#EFF6FF] border border-[#BFDBFE] text-[#1D4ED8] text-[10px] font-black uppercase">{fr?'Ouvrir le coffre':'Open vault'}</button>
        </Section>

        <Section icon={Users} title={fr?'9. Réseau professionnel':'9. Professional network'}>
          <p>{fr?'Recherchez d’autres utilisateurs CERTI-PAY, envoyez une demande de connexion et échangez des messages avec vos contacts professionnels.':'Find other CERTI-PAY users, send connection requests and exchange messages with professional contacts.'}</p>
          <button onClick={()=>setPayTab('network')} className="px-3 py-2 bg-[#EFF6FF] border border-[#BFDBFE] text-[#1D4ED8] text-[10px] font-black uppercase">{fr?'Ouvrir le réseau':'Open network'}</button>
        </Section>

        <Section icon={Gift} title={fr?'10. Parrainage & missions':'10. Referrals & missions'}>
          <p>{fr?'Partagez votre lien ou code de parrainage, suivez les missions disponibles et consultez les récompenses indiquées dans votre espace. Les récompenses dépendent des règles et validations affichées dans l’application.':'Share your referral link or code, follow available missions and review rewards in your account. Rewards depend on the rules and validations shown in the app.'}</p>
          <button onClick={()=>setPayTab('referral')} className="px-3 py-2 bg-[#EFF6FF] border border-[#BFDBFE] text-[#1D4ED8] text-[10px] font-black uppercase">{fr?'Ouvrir le parrainage':'Open referrals'}</button>
        </Section>
      </div>

      <section className="bg-[#EFF6FF] border border-[#BFDBFE] p-4 sm:p-5 space-y-2">
        <div className="flex items-center gap-2 text-[#1D4ED8] font-black uppercase text-xs"><AlertTriangle className="w-4 h-4"/>{fr?'À savoir sur le cash-in et le cash-out':'Important about cash-in and cash-out'}</div>
        <p className="text-xs text-[#334155] leading-relaxed">{fr?'Les opérations décrites ci-dessus utilisent les virements internes CERTI-PAY et la caisse physique de l’agent. Cette version de l’application ne déclenche pas, à elle seule, un dépôt ou un retrait direct sur un compte MTN MoMo ou Orange Money. Le transfert Mobile Money externe doit être effectué et vérifié séparément sur le canal officiel du fournisseur, si l’opération le nécessite. N’annoncez jamais un paiement Mobile Money comme automatique si aucune confirmation officielle n’a été reçue.':'The workflows above use internal CERTI-PAY transfers and the agent’s physical cash. This app version does not, by itself, initiate a direct deposit or withdrawal to an MTN MoMo or Orange Money account. Any external Mobile Money transfer must be completed and verified separately through the provider’s official channel when required. Never describe a Mobile Money payment as automatic without official confirmation.'}</p>
      </section>

      <header className="bg-[#0F172A] text-white p-5 sm:p-6 space-y-2">
        <div className="text-[10px] text-sky-300 font-black uppercase tracking-widest">{fr?'Programme agents • Cameroun':'Agent programme • Cameroon'}</div>
        <h2 className="font-display font-black text-xl sm:text-2xl uppercase">{fr?'Conditions pour ouvrir un point CERTI-PAY':'Requirements to open a CERTI-PAY outlet'}</h2>
        <p className="text-xs text-slate-300">{fr?'Conditions communiquées pour le programme d’agents au Cameroun.':'Requirements provided for the agent programme in Cameroon.'}</p>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <Section icon={MapPin} title={fr?'1. Localisation & organisation':'1. Location & work arrangement'}>
          <p>{fr?'Toutes les villes du Cameroun. Le travail est organisé à distance depuis la ville où se trouve l’agent.':'All cities in Cameroon. Work is organized remotely from the agent’s city.'}</p>
        </Section>
        <Section icon={Banknote} title={fr?'2. Rémunération annoncée':'2. Stated remuneration'}>
          <p className="text-lg font-black text-[#0F172A]">300 000 FCFA / {fr?'mois':'month'}</p>
          <p>{fr?'Salaire mensuel de 300 000 FCFA crédité In-App. Après connexion, l’agent utilise le bouton « Recevoir 300 000 FCFA » affiché en haut du tableau de bord. Un nouveau crédit ne peut être réclamé que 30 jours après le précédent.':'Monthly salary credited in-app, subject to the agent programme terms.'}</p>
        </Section>
        <Section icon={Wallet} title={fr?'3. Caution de fonctionnement':'3. Operating deposit'}>
          <p className="text-lg font-black text-[#0F172A]">50 000 FCFA</p>
          <p>{fr?'Prévoir une caution en espèces destinée à couvrir les opérations de retrait et de dépôt du point. Demander un reçu officiel et les conditions écrites de restitution avant tout versement.':'Provide a cash deposit intended to cover the outlet’s cash-in and cash-out operations. Request an official receipt and written refund terms before paying.'}</p>
        </Section>
        <Section icon={IdCard} title={fr?'4. Pièce d’identité valide':'4. Valid identity document'}>
          <p>{fr?'Fournir une Carte Nationale d’Identité (CNI) ou un permis de conduire en cours de validité.':'Provide a valid National Identity Card (CNI) or driving licence.'}</p>
        </Section>
        <Section icon={BookOpen} title={fr?'5. Maîtrise de CERTI-PAY':'5. CERTI-PAY proficiency'}>
          <p>{fr?'Savoir utiliser l’application pour effectuer et contrôler les dépôts, retraits et transferts, vérifier les soldes et consulter les reçus. Le présent guide constitue le parcours de prise en main.':'Know how to use the app to perform and verify deposits, withdrawals and transfers, check balances and review receipts. This guide is the onboarding reference.'}</p>
        </Section>
      </div>

      <section className="bg-white border border-[#E2E8F0] p-4 sm:p-5 space-y-2">
        <div className="flex items-center gap-2 text-[#0F172A] font-black uppercase text-xs"><ShieldCheck className="w-4 h-4 text-[#2563EB]"/>{fr?'Sécurité et cadre d’activité':'Security and operating framework'}</div>
        <p className="text-xs text-[#475569] leading-relaxed">{fr?'La caution, la rémunération et l’ouverture d’un point doivent être confirmées par un document officiel CERTI-PAY précisant l’identité de l’entité responsable, les conditions de paiement et de remboursement, les tâches de l’agent et les procédures de réclamation. Ces informations décrivent les conditions du programme communiquées ici ; elles ne remplacent pas un contrat ni les autorisations réglementaires éventuellement nécessaires au Cameroun.':'The deposit, remuneration and outlet appointment should be confirmed in an official CERTI-PAY document identifying the responsible entity, payment and refund terms, agent duties and complaint process. These details describe the programme requirements supplied here; they do not replace a contract or any regulatory approvals that may be required in Cameroon.'}</p>
      </section>
    </div>
  );
};
