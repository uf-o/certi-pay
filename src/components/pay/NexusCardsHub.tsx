import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { useApp } from '../../context/AppContext.js';
import {
  CreditCard,
  ShieldCheck,
  Upload,
  CheckCircle2,
  Clock,
  AlertTriangle,
  Lock,
  Unlock,
  Eye,
  Trash2,
  RefreshCw,
  ExternalLink,
  Plus,
  FileCheck2,
  UserCheck
} from 'lucide-react';

interface NexusNationality {
  code: string;
  name: string;
}

interface RequiredDocGroup {
  name: string;
  type: 'ANY_REQUIRED' | 'ALL_REQUIRED';
  documents: Array<{ code: string }>;
}

interface UploadedDocRecord {
  documentType: string;
  fileName: string;
  mimeType: string;
  sizeBytes: number;
  uploadedAt: string;
}

interface KycProfile {
  user_id: string;
  nexus_party_key: string | null;
  onboarding_session_id: string | null;
  kyc_status: 'UNVERIFIED' | 'INIT' | 'WAITING_FOR_INFORMATION' | 'UNDER_VERIFICATION' | 'VERIFIED' | 'REFUSED' | 'REFUSED_TIMEOUT' | string;
  nationality: string;
  party_payload: any;
  required_documents: RequiredDocGroup[];
  uploaded_documents: UploadedDocRecord[];
  rejection_reason?: string | null;
  last_synced_at?: string | null;
}

interface NexusVirtualCard {
  card_id: string;
  user_id: string;
  party_key: string;
  card_name: string;
  card_category: string;
  last4: string;
  expiration_date: string;
  status: 'PRE_ACTIVE' | 'ACTIVE' | 'FROZEN' | 'SUSPENDED' | 'IN_TERMINATION' | 'TERMINATED' | string;
  payment_method_id?: string | null;
  created_at: string;
}

interface NexusCardTransaction {
  event_id: string;
  card_id: string;
  last4: string;
  transaction_name: string;
  reference: string;
  transaction_type: string;
  base_amount: number;
  total_amount: number;
  fee_amount: number;
  currency_code: string;
  merchant_country: string;
  running_balance: number;
  status: string;
  created_at: string;
}

const DEFAULT_NATIONALITIES: NexusNationality[] = [
  { code: 'CM', name: 'Cameroon' },
  { code: 'CI', name: "Côte d'Ivoire" },
  { code: 'SN', name: 'Senegal' },
  { code: 'GA', name: 'Gabon' },
  { code: 'CG', name: 'Congo' },
  { code: 'FR', name: 'France' }
];

const DEFAULT_REQUIRED_DOCS: RequiredDocGroup[] = [
  {
    name: "Pièce d'identité",
    type: 'ANY_REQUIRED',
    documents: [{ code: 'ID_CARD' }, { code: 'PASSPORT' }]
  },
  {
    name: 'Plan de localisation',
    type: 'ALL_REQUIRED',
    documents: [{ code: 'LOCATION_PLAN' }]
  },
  {
    name: 'Selfie de vérification',
    type: 'ALL_REQUIRED',
    documents: [{ code: 'SELFIE' }]
  }
];

const docLabel = (code: string, isFr: boolean): string => {
  const map: Record<string, { fr: string; en: string }> = {
    ID_CARD: { fr: "Carte Nationale d'Identité (CNI)", en: 'National ID Card' },
    PASSPORT: { fr: 'Passeport', en: 'Passport' },
    RESIDENT_CARD: { fr: 'Carte de séjour / Résident', en: 'Residence Permit' },
    DRIVER_LICENSE: { fr: 'Permis de conduire', en: 'Driver License' },
    LOCATION_PLAN: { fr: 'Plan de localisation / Domicile', en: 'Location Plan / Proof of Address' },
    PROOF_OF_ADDRESS: { fr: 'Justificatif de domicile', en: 'Proof of Address' },
    SELFIE: { fr: 'Selfie avec visage dégagé', en: 'Live Selfie Photo' }
  };
  const found = map[code];
  if (found) return isFr ? found.fr : found.en;
  return code;
};

const readFileAsBase64 = (file: File): Promise<string> =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ''));
    reader.onerror = () => reject(new Error('Impossible de lire le fichier sélectionné.'));
    reader.readAsDataURL(file);
  });

export const NexusCardsHub: React.FC = () => {
  const { currentUser, authFetch, setShowGoogleAuthModal, addToast, language } = useApp() as any;
  const isFr = language === 'fr';

  const [loading, setLoading] = useState<boolean>(true);
  const [busy, setBusy] = useState<boolean>(false);
  const [error, setError] = useState<string>('');

  const [nationalities, setNationalities] = useState<NexusNationality[]>(DEFAULT_NATIONALITIES);
  const [kycProfile, setKycProfile] = useState<KycProfile | null>(null);
  const [cards, setCards] = useState<NexusVirtualCard[]>([]);
  const [cardTransactions, setCardTransactions] = useState<NexusCardTransaction[]>([]);

  // Step 1 KYC Form state
  const [firstName, setFirstName] = useState('');
  const [familyName, setFamilyName] = useState('');
  const [givenName, setGivenName] = useState('');
  const [birthDate, setBirthDate] = useState('');
  const [nationality, setNationality] = useState('CM');
  const [idDocumentType, setIdDocumentType] = useState<'ID_CARD' | 'PASSPORT' | 'RESIDENT_CARD' | 'DRIVER_LICENSE'>('ID_CARD');
  const [idDocumentNumber, setIdDocumentNumber] = useState('');
  const [taxIdNumber, setTaxIdNumber] = useState('');
  const [address1, setAddress1] = useState('');
  const [city, setCity] = useState('Douala');
  const [region, setRegion] = useState('Littoral');
  const [country, setCountry] = useState('CM');
  const [birthCity, setBirthCity] = useState('');
  const [email, setEmail] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');

  // Step 2 KYC Upload state
  const [selectedAnyDocByGroup, setSelectedAnyDocByGroup] = useState<Record<number, string>>({});
  const [uploadingDocCode, setUploadingDocCode] = useState<string | null>(null);

  // Cards Dashboard state
  const [newCardName, setNewCardName] = useState('');
  const [secureViewUrl, setSecureViewUrl] = useState<string | null>(null);
  const [secureViewCardId, setSecureViewCardId] = useState<string | null>(null);
  const [confirmTerminateCardId, setConfirmTerminateCardId] = useState<string | null>(null);

  // Pre-fill user details when logged in
  useEffect(() => {
    if (currentUser) {
      const parts = String(currentUser.display_name || '').trim().split(/\s+/);
      if (!firstName && parts.length > 0) setFirstName(parts[0] || '');
      if (!familyName && parts.length > 1) setFamilyName(parts.slice(1).join(' '));
      if (!email && currentUser.email && !String(currentUser.email).includes('invalid')) {
        setEmail(currentUser.email);
      }
      if (!newCardName && currentUser.display_name) {
        setNewCardName(currentUser.display_name);
      }
    }
  }, [currentUser]);

  const loadAll = useCallback(async () => {
    if (!currentUser) {
      setLoading(false);
      return;
    }
    setLoading(true);
    setError('');
    try {
      const [natRes, kycRes, cardsRes] = await Promise.all([
        fetch('/api/nexus/config/nationalities').then(r => r.json()).catch(() => null),
        authFetch('/api/nexus/kyc/status').then(r => r.json()),
        authFetch('/api/nexus/cards').then(r => r.json())
      ]);

      if (natRes?.success && Array.isArray(natRes.nationalities) && natRes.nationalities.length > 0) {
        setNationalities(natRes.nationalities);
      }
      if (kycRes?.success && kycRes.profile) {
        setKycProfile(kycRes.profile);
      } else if (kycRes?.error) {
        setError(kycRes.error);
      }
      if (cardsRes?.success) {
        setCards(Array.isArray(cardsRes.cards) ? cardsRes.cards : []);
        setCardTransactions(Array.isArray(cardsRes.transactions) ? cardsRes.transactions : []);
      }
    } catch (err: any) {
      setError(err?.message || (isFr ? 'Impossible de charger les données Nexus.' : 'Unable to load Nexus data.'));
    } finally {
      setLoading(false);
    }
  }, [currentUser, authFetch, isFr]);

  useEffect(() => {
    void loadAll();
  }, [loadAll]);

  const requiredGroups: RequiredDocGroup[] = useMemo(() => {
    const list = kycProfile?.required_documents;
    if (Array.isArray(list) && list.length > 0) return list;
    return DEFAULT_REQUIRED_DOCS;
  }, [kycProfile]);

  const uploadedDocs: UploadedDocRecord[] = useMemo(() => {
    return Array.isArray(kycProfile?.uploaded_documents) ? kycProfile.uploaded_documents : [];
  }, [kycProfile]);

  const areAllRequiredDocsUploaded = useMemo(() => {
    const uploadedCodes = new Set(uploadedDocs.map(d => d.documentType));
    return requiredGroups.every(group => {
      const docs = group.documents || [];
      if (docs.length === 0) return true;
      if (group.type === 'ANY_REQUIRED') {
        return docs.some(d => uploadedCodes.has(d.code));
      }
      return docs.every(d => uploadedCodes.has(d.code));
    });
  }, [requiredGroups, uploadedDocs]);

  const handleCreateSession = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError('');
    try {
      const res = await authFetch('/api/nexus/kyc/session', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          firstName,
          familyName,
          givenName,
          birthDate,
          idDocumentType,
          idDocumentNumber,
          taxIdNumber,
          nationality,
          address1,
          city,
          region,
          country,
          birthCity: birthCity || city,
          email,
          phoneNumber
        })
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Échec de création de la session KYC Nexus.');
      }
      setKycProfile(data.profile);
      addToast(
        'success',
        isFr ? 'Session KYC créée' : 'KYC Session Created',
        isFr ? 'Téléversez maintenant vos justificatifs pour vérification par Nexus.' : 'Now upload your required documents for Nexus verification.'
      );
    } catch (err: any) {
      setError(err?.message || 'Erreur lors de la création de session KYC.');
    } finally {
      setBusy(false);
    }
  };

  const handleUploadFile = async (documentType: string, file: File | undefined) => {
    if (!file || !kycProfile?.onboarding_session_id) return;
    if (file.size > 10 * 1024 * 1024) {
      setError(isFr ? 'Le fichier dépasse la limite de 10 Mo.' : 'File exceeds the 10 MB limit.');
      return;
    }
    setUploadingDocCode(documentType);
    setError('');
    try {
      const fileBase64 = await readFileAsBase64(file);
      const res = await authFetch('/api/nexus/kyc/upload-doc', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sessionId: kycProfile.onboarding_session_id,
          documentType,
          fileName: file.name,
          mimeType: file.type || 'image/jpeg',
          fileBase64
        })
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Échec du téléversement vers Nexus.');
      }
      setKycProfile(data.profile);
      addToast(
        'success',
        isFr ? 'Document transmis à Nexus' : 'Document Uploaded',
        `${docLabel(documentType, isFr)}`
      );
    } catch (err: any) {
      setError(err?.message || 'Erreur lors de l’envoi du document.');
    } finally {
      setUploadingDocCode(null);
    }
  };

  const handleSubmitKyc = async () => {
    if (!kycProfile?.onboarding_session_id) return;
    setBusy(true);
    setError('');
    try {
      const res = await authFetch('/api/nexus/kyc/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sessionId: kycProfile.onboarding_session_id })
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Échec de soumission du dossier KYC.');
      }
      setKycProfile(data.profile);
      addToast(
        'success',
        isFr ? 'Dossier KYC soumis à Nexus' : 'KYC Submitted to Nexus',
        isFr ? 'Votre vérification est en cours de traitement par Nexus.' : 'Your verification is now under review by Nexus.'
      );
    } catch (err: any) {
      setError(err?.message || 'Erreur lors de la soumission KYC.');
    } finally {
      setBusy(false);
    }
  };

  const handleSyncKyc = async () => {
    setBusy(true);
    setError('');
    try {
      const res = await authFetch('/api/nexus/kyc/sync', { method: 'POST' });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Impossible de synchroniser le statut KYC.');
      }
      setKycProfile(data.profile);
      if (data.profile?.kyc_status === 'VERIFIED') {
        await loadAll();
        addToast('success', isFr ? 'KYC Validé par Nexus' : 'KYC Verified', isFr ? 'Vous pouvez maintenant émettre vos cartes virtuelles.' : 'You can now issue virtual cards.');
      }
    } catch (err: any) {
      setError(err?.message || 'Erreur de synchronisation KYC.');
    } finally {
      setBusy(false);
    }
  };

  const handleIssueCard = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError('');
    try {
      const res = await authFetch('/api/nexus/cards', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ cardName: newCardName })
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Échec de création de carte virtuelle Nexus.');
      }
      addToast(
        'success',
        isFr ? 'Carte virtuelle Nexus créée' : 'Nexus Virtual Card Created',
        `•••• ${data.card?.last4 || ''}`
      );
      await loadAll();
    } catch (err: any) {
      setError(err?.message || 'Erreur lors de l’émission de carte.');
    } finally {
      setBusy(false);
    }
  };

  const handleFreezeToggle = async (card: NexusVirtualCard) => {
    const shouldFreeze = card.status !== 'FROZEN';
    setBusy(true);
    setError('');
    try {
      const res = await authFetch(`/api/nexus/cards/${encodeURIComponent(card.card_id)}/freeze`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ freeze: shouldFreeze })
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Échec de mise à jour du statut de la carte.');
      }
      setCards(prev => prev.map(c => (c.card_id === card.card_id ? data.card : c)));
      addToast(
        'success',
        shouldFreeze ? (isFr ? 'Carte gelée' : 'Card Frozen') : (isFr ? 'Carte réactivée' : 'Card Reactivated'),
        `•••• ${card.last4}`
      );
    } catch (err: any) {
      setError(err?.message || 'Erreur lors du changement d’état de la carte.');
    } finally {
      setBusy(false);
    }
  };

  const handleViewSecureDetails = async (card: NexusVirtualCard) => {
    setBusy(true);
    setError('');
    try {
      const res = await authFetch(`/api/nexus/cards/${encodeURIComponent(card.card_id)}/view-details`);
      const data = await res.json();
      if (!res.ok || !data.success || !data.url) {
        throw new Error(data.error || 'Lien PCI DSS indisponible.');
      }
      setSecureViewUrl(data.url);
      setSecureViewCardId(card.card_id);
    } catch (err: any) {
      setError(err?.message || 'Impossible de récupérer le lien sécurisé de la carte.');
    } finally {
      setBusy(false);
    }
  };

  const handleTerminateCard = async (cardId: string) => {
    setBusy(true);
    setError('');
    try {
      const res = await authFetch(`/api/nexus/cards/${encodeURIComponent(cardId)}`, {
        method: 'DELETE'
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Échec de résiliation.');
      }
      setCards(prev => prev.map(c => (c.card_id === cardId ? data.card : c)));
      setConfirmTerminateCardId(null);
      addToast('info', isFr ? 'Carte résiliée' : 'Card Terminated', isFr ? 'La carte a été supprimée définitivement.' : 'Card permanently terminated.');
    } catch (err: any) {
      setError(err?.message || 'Erreur lors de la résiliation.');
    } finally {
      setBusy(false);
    }
  };

  if (!currentUser) {
    return (
      <div className="max-w-3xl mx-auto bg-white border border-[#CBD5E1] p-6 sm:p-8 text-center space-y-4 font-mono">
        <div className="w-12 h-12 mx-auto bg-[#EFF6FF] border border-[#BFDBFE] flex items-center justify-center">
          <CreditCard className="w-6 h-6 text-[#2563EB]" />
        </div>
        <h2 className="text-xl font-display font-bold text-[#0F172A]">
          {isFr ? 'Cartes Virtuelles Nexus & Vérification KYC' : 'Nexus Virtual Cards & KYC Verification'}
        </h2>
        <p className="text-xs text-[#64748B] max-w-md mx-auto leading-relaxed">
          {isFr
            ? 'Connectez-vous à votre compte Certi-Pay pour soumettre votre vérification d’identité auprès de Nexus et gérer vos cartes virtuelles.'
            : 'Sign in to your Certi-Pay account to complete your KYC verification with Nexus and manage your virtual cards.'}
        </p>
        <button
          type="button"
          onClick={() => setShowGoogleAuthModal(true)}
          className="px-5 py-2.5 bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-bold text-xs inline-flex items-center gap-2 cursor-pointer"
        >
          <UserCheck className="w-4 h-4" />
          <span>{isFr ? "S'inscrire / Se connecter" : 'Register / Sign In'}</span>
        </button>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto bg-white border border-[#E2E8F0] p-8 text-center font-mono text-xs text-[#64748B] space-y-2">
        <RefreshCw className="w-5 h-5 mx-auto animate-spin text-[#2563EB]" />
        <div>{isFr ? 'Chargement de votre dossier KYC et de vos cartes Nexus...' : 'Loading your Nexus KYC dossier and virtual cards...'}</div>
      </div>
    );
  }

  const kycStatus = kycProfile?.kyc_status || 'UNVERIFIED';
  const hasSessionReadyForUpload = Boolean(
    kycProfile?.onboarding_session_id &&
    (kycStatus === 'INIT' || kycStatus === 'WAITING_FOR_INFORMATION')
  );
  const isUnderVerification = kycStatus === 'UNDER_VERIFICATION';
  const isVerified = kycStatus === 'VERIFIED';
  const isRefused = kycStatus === 'REFUSED' || kycStatus === 'REFUSED_TIMEOUT';

  return (
    <div className="max-w-5xl mx-auto space-y-5 font-mono text-[#0F172A]">
      {/* Header Banner */}
      <section className="bg-white border border-[#E2E8F0] p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="text-xs text-[#64748B] flex items-center gap-2">
            <span>Nexus BaaS Gateway</span>
            <span aria-hidden="true">·</span>
            <span>{isFr ? 'KYC géré par Nexus (Option A)' : 'KYC managed by Nexus (Option A)'}</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-display font-bold text-[#0F172A]">
            {isFr ? 'Cartes Virtuelles Nexus' : 'Nexus Virtual Cards'}
          </h2>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <div
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 border text-xs font-bold ${
              isVerified
                ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                : isUnderVerification
                  ? 'bg-amber-50 text-amber-800 border-amber-300'
                  : isRefused
                    ? 'bg-rose-50 text-rose-800 border-rose-300'
                    : 'bg-[#F8FAFC] text-[#475569] border-[#CBD5E1]'
            }`}
          >
            {isVerified ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            ) : isUnderVerification ? (
              <Clock className="w-4 h-4 text-amber-600" />
            ) : (
              <ShieldCheck className="w-4 h-4 text-[#2563EB]" />
            )}
            <span>
              {isFr ? 'Statut KYC :' : 'KYC Status:'} {kycStatus}
            </span>
          </div>

          {kycProfile?.onboarding_session_id && !isVerified && (
            <button
              type="button"
              onClick={() => void handleSyncKyc()}
              disabled={busy}
              className="px-3 py-1.5 bg-[#EFF6FF] hover:bg-[#DBEAFE] text-[#2563EB] border border-[#BFDBFE] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${busy ? 'animate-spin' : ''}`} />
              <span>{isFr ? 'Actualiser' : 'Sync'}</span>
            </button>
          )}
        </div>
      </section>

      {error && (
        <div className="bg-rose-50 border border-rose-300 p-4 text-xs text-rose-800 flex items-start gap-2.5">
          <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
          <div className="leading-relaxed">{error}</div>
        </div>
      )}

      {/* STATE 2: UNDER VERIFICATION */}
      {isUnderVerification && (
        <section className="bg-white border border-[#E2E8F0] p-6 space-y-4">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 bg-amber-50 border border-amber-200 flex items-center justify-center shrink-0">
              <Clock className="w-5 h-5 text-amber-600" />
            </div>
            <div className="space-y-1">
              <h3 className="text-base font-display font-bold text-[#0F172A]">
                {isFr ? 'Votre dossier KYC est en cours de vérification par Nexus' : 'Your KYC dossier is under review by Nexus'}
              </h3>
              <p className="text-xs text-[#64748B] leading-relaxed">
                {isFr
                  ? 'Vos pièces ont été transmises à Nexus. Dès que Nexus valide votre identité (statut VERIFIED), la création et la gestion des cartes virtuelles seront automatiquement débloquées ici.'
                  : 'Your documents have been submitted to Nexus. Once Nexus approves your identity (VERIFIED), virtual card issuance will automatically unlock here.'}
              </p>
              <div className="pt-2 text-[11px] text-[#475569] space-x-3">
                <span>Session : <strong>{kycProfile?.onboarding_session_id}</strong></span>
                {kycProfile?.nexus_party_key && (
                  <span>Party : <strong>{kycProfile.nexus_party_key}</strong></span>
                )}
              </div>
            </div>
          </div>

          <div>
            <button
              type="button"
              onClick={() => void handleSyncKyc()}
              disabled={busy}
              className="px-4 py-2.5 bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-bold inline-flex items-center gap-2 cursor-pointer"
            >
              <RefreshCw className={`w-4 h-4 ${busy ? 'animate-spin' : ''}`} />
              <span>{isFr ? 'Vérifier la réponse de Nexus' : 'Check Nexus verification status'}</span>
            </button>
          </div>
        </section>
      )}

      {/* STATE 1: ONBOARDING KYC STEPPER (UNVERIFIED / INIT / REFUSED) */}
      {!isVerified && !isUnderVerification && (
        <section className="bg-white border border-[#E2E8F0] p-5 sm:p-6 space-y-6">
          {isRefused && (
            <div className="bg-rose-50 border border-rose-200 p-4 text-xs text-rose-900 space-y-1">
              <div className="font-bold">
                {isFr ? `Dossier refusé par Nexus (${kycStatus})` : `Dossier refused by Nexus (${kycStatus})`}
              </div>
              {kycProfile?.rejection_reason && <div>{kycProfile.rejection_reason}</div>}
              <div>
                {isFr
                  ? 'Vous pouvez corriger vos informations et soumettre une nouvelle vérification ci-dessous.'
                  : 'You can update your information and submit a new verification below.'}
              </div>
            </div>
          )}

          {/* Step indicators */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 border-b border-[#E2E8F0] pb-4 text-xs">
            <div className={`p-3 border ${!hasSessionReadyForUpload ? 'border-[#2563EB] bg-[#EFF6FF]' : 'border-[#E2E8F0] bg-[#F8FAFC]'}`}>
              <div className="font-bold text-[#0F172A]">01. {isFr ? 'Identité & Coordonnées' : 'Identity & Address'}</div>
              <div className="text-[11px] text-[#64748B] mt-0.5">{isFr ? 'Création du Party Nexus' : 'Create Nexus Party'}</div>
            </div>
            <div className={`p-3 border ${hasSessionReadyForUpload && !areAllRequiredDocsUploaded ? 'border-[#2563EB] bg-[#EFF6FF]' : 'border-[#E2E8F0] bg-[#F8FAFC]'}`}>
              <div className="font-bold text-[#0F172A]">02. {isFr ? 'Photos & Justificatifs' : 'Document Uploads'}</div>
              <div className="text-[11px] text-[#64748B] mt-0.5">{isFr ? 'Pièce, Plan, Selfie (≤ 10 Mo)' : 'ID, Address Plan, Selfie'}</div>
            </div>
            <div className={`p-3 border ${hasSessionReadyForUpload && areAllRequiredDocsUploaded ? 'border-[#2563EB] bg-[#EFF6FF]' : 'border-[#E2E8F0] bg-[#F8FAFC]'}`}>
              <div className="font-bold text-[#0F172A]">03. {isFr ? 'Soumission à Nexus' : 'Submit to Nexus'}</div>
              <div className="text-[11px] text-[#64748B] mt-0.5">{isFr ? 'Validation externe par Nexus' : 'External review by Nexus'}</div>
            </div>
          </div>

          {/* Step 1 Form */}
          {!hasSessionReadyForUpload && (
            <form onSubmit={handleCreateSession} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                <label className="block space-y-1">
                  <span className="font-bold text-[#475569]">{isFr ? 'Prénom *' : 'First Name *'}</span>
                  <input
                    required
                    value={firstName}
                    onChange={e => setFirstName(e.target.value)}
                    placeholder="Jean"
                    className="w-full px-3 py-2.5 border border-[#CBD5E1] bg-white focus:border-[#2563EB] outline-none"
                  />
                </label>

                <label className="block space-y-1">
                  <span className="font-bold text-[#475569]">{isFr ? 'Nom de famille *' : 'Family Name *'}</span>
                  <input
                    required
                    value={familyName}
                    onChange={e => setFamilyName(e.target.value)}
                    placeholder="Nseke"
                    className="w-full px-3 py-2.5 border border-[#CBD5E1] bg-white focus:border-[#2563EB] outline-none"
                  />
                </label>

                <label className="block space-y-1">
                  <span className="font-bold text-[#475569]">{isFr ? 'Autres prénoms' : 'Given / Middle Name'}</span>
                  <input
                    value={givenName}
                    onChange={e => setGivenName(e.target.value)}
                    placeholder="Christophe"
                    className="w-full px-3 py-2.5 border border-[#CBD5E1] bg-white focus:border-[#2563EB] outline-none"
                  />
                </label>

                <label className="block space-y-1">
                  <span className="font-bold text-[#475569]">{isFr ? 'Date de naissance *' : 'Birth Date *'}</span>
                  <input
                    required
                    type="date"
                    value={birthDate}
                    onChange={e => setBirthDate(e.target.value)}
                    className="w-full px-3 py-2.5 border border-[#CBD5E1] bg-white focus:border-[#2563EB] outline-none"
                  />
                </label>

                <label className="block space-y-1">
                  <span className="font-bold text-[#475569]">{isFr ? 'Nationalité *' : 'Nationality *'}</span>
                  <select
                    required
                    value={nationality}
                    onChange={e => {
                      setNationality(e.target.value);
                      setCountry(e.target.value);
                    }}
                    className="w-full px-3 py-2.5 border border-[#CBD5E1] bg-white focus:border-[#2563EB] outline-none"
                  >
                    {nationalities.map(n => (
                      <option key={n.code} value={n.code}>
                        {n.name} ({n.code})
                      </option>
                    ))}
                  </select>
                </label>

                <label className="block space-y-1">
                  <span className="font-bold text-[#475569]">{isFr ? "Type de pièce d'identité *" : 'ID Document Type *'}</span>
                  <select
                    value={idDocumentType}
                    onChange={e => setIdDocumentType(e.target.value as any)}
                    className="w-full px-3 py-2.5 border border-[#CBD5E1] bg-white focus:border-[#2563EB] outline-none"
                  >
                    <option value="ID_CARD">{isFr ? "Carte Nationale d'Identité (ID_CARD)" : 'National ID (ID_CARD)'}</option>
                    <option value="PASSPORT">{isFr ? 'Passeport (PASSPORT)' : 'Passport (PASSPORT)'}</option>
                    <option value="RESIDENT_CARD">{isFr ? 'Carte de résident (RESIDENT_CARD)' : 'Resident Card'}</option>
                  </select>
                </label>

                <label className="block space-y-1">
                  <span className="font-bold text-[#475569]">{isFr ? 'Numéro de pièce *' : 'Document Number *'}</span>
                  <input
                    required
                    value={idDocumentNumber}
                    onChange={e => setIdDocumentNumber(e.target.value)}
                    placeholder="1122334455"
                    className="w-full px-3 py-2.5 border border-[#CBD5E1] bg-white focus:border-[#2563EB] outline-none"
                  />
                </label>

                <label className="block space-y-1">
                  <span className="font-bold text-[#475569]">{isFr ? 'NIU / Numéro fiscal' : 'Tax ID Number'}</span>
                  <input
                    value={taxIdNumber}
                    onChange={e => setTaxIdNumber(e.target.value)}
                    placeholder="P0123456789"
                    className="w-full px-3 py-2.5 border border-[#CBD5E1] bg-white focus:border-[#2563EB] outline-none"
                  />
                </label>

                <label className="block space-y-1">
                  <span className="font-bold text-[#475569]">{isFr ? 'Téléphone mobile *' : 'Phone Number *'}</span>
                  <input
                    required
                    value={phoneNumber}
                    onChange={e => setPhoneNumber(e.target.value)}
                    placeholder="690000000"
                    className="w-full px-3 py-2.5 border border-[#CBD5E1] bg-white focus:border-[#2563EB] outline-none"
                  />
                </label>

                <label className="block space-y-1">
                  <span className="font-bold text-[#475569]">{isFr ? 'Email *' : 'Email *'}</span>
                  <input
                    required
                    type="email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    placeholder="nom@exemple.com"
                    className="w-full px-3 py-2.5 border border-[#CBD5E1] bg-white focus:border-[#2563EB] outline-none"
                  />
                </label>

                <label className="block space-y-1 sm:col-span-2">
                  <span className="font-bold text-[#475569]">{isFr ? 'Adresse de résidence *' : 'Residential Address *'}</span>
                  <input
                    required
                    value={address1}
                    onChange={e => setAddress1(e.target.value)}
                    placeholder="Bonapriso, Rue Toyota, BP 1234"
                    className="w-full px-3 py-2.5 border border-[#CBD5E1] bg-white focus:border-[#2563EB] outline-none"
                  />
                </label>

                <label className="block space-y-1">
                  <span className="font-bold text-[#475569]">{isFr ? 'Ville *' : 'City *'}</span>
                  <input
                    required
                    value={city}
                    onChange={e => setCity(e.target.value)}
                    placeholder="Douala"
                    className="w-full px-3 py-2.5 border border-[#CBD5E1] bg-white focus:border-[#2563EB] outline-none"
                  />
                </label>

                <label className="block space-y-1">
                  <span className="font-bold text-[#475569]">{isFr ? 'Région *' : 'Region *'}</span>
                  <input
                    required
                    value={region}
                    onChange={e => setRegion(e.target.value)}
                    placeholder="Littoral"
                    className="w-full px-3 py-2.5 border border-[#CBD5E1] bg-white focus:border-[#2563EB] outline-none"
                  />
                </label>

                <label className="block space-y-1">
                  <span className="font-bold text-[#475569]">{isFr ? 'Lieu de naissance *' : 'Place of Birth *'}</span>
                  <input
                    required
                    value={birthCity}
                    onChange={e => setBirthCity(e.target.value)}
                    placeholder="Yaoundé"
                    className="w-full px-3 py-2.5 border border-[#CBD5E1] bg-white focus:border-[#2563EB] outline-none"
                  />
                </label>
              </div>

              <div className="pt-2 flex items-center justify-end">
                <button
                  type="submit"
                  disabled={busy}
                  className="px-5 py-2.5 bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-bold text-xs inline-flex items-center gap-2 cursor-pointer disabled:opacity-60"
                >
                  {busy ? <RefreshCw className="w-4 h-4 animate-spin" /> : <ShieldCheck className="w-4 h-4" />}
                  <span>
                    {isFr ? 'Continuer vers l’envoi des documents' : 'Continue to Document Upload'}
                  </span>
                </button>
              </div>
            </form>
          )}

          {/* Step 2 & 3 Document Upload UI */}
          {hasSessionReadyForUpload && (
            <div className="space-y-5 text-xs">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 bg-[#F8FAFC] border border-[#E2E8F0] p-3.5">
                <div>
                  <div className="font-bold text-[#0F172A]">
                    {isFr ? 'Session KYC initialisée auprès de Nexus' : 'KYC Session Initialized with Nexus'}
                  </div>
                  <div className="text-[11px] text-[#64748B]">
                    Session : {kycProfile?.onboarding_session_id} · Party : {kycProfile?.nexus_party_key || '—'}
                  </div>
                </div>
                <span className="text-[11px] font-bold text-[#2563EB]">
                  {isFr ? '10 Mo max par fichier (JPG, PNG, PDF)' : 'Max 10 MB per file (JPG, PNG, PDF)'}
                </span>
              </div>

              <div className="space-y-4">
                {requiredGroups.map((group, gIdx) => {
                  const docs = group.documents || [];
                  const isAny = group.type === 'ANY_REQUIRED';
                  const activeAnyCode = selectedAnyDocByGroup[gIdx] || docs[0]?.code || 'ID_CARD';
                  const docsToRender = isAny ? [{ code: activeAnyCode }] : docs;

                  return (
                    <div key={`${group.name}-${gIdx}`} className="border border-[#CBD5E1] p-4 space-y-3">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                        <div>
                          <h4 className="font-display font-bold text-sm text-[#0F172A]">{group.name}</h4>
                          <p className="text-[11px] text-[#64748B]">
                            {isAny
                              ? (isFr ? 'Choisissez un document dans la liste ci-dessous.' : 'Choose one document from the options below.')
                              : (isFr ? 'Tous les documents de cette section sont obligatoires.' : 'All documents in this section are required.')}
                          </p>
                        </div>

                        {isAny && docs.length > 1 && (
                          <select
                            value={activeAnyCode}
                            onChange={e => setSelectedAnyDocByGroup(prev => ({ ...prev, [gIdx]: e.target.value }))}
                            className="px-3 py-1.5 border border-[#CBD5E1] bg-white text-xs font-bold outline-none focus:border-[#2563EB]"
                          >
                            {docs.map(d => (
                              <option key={d.code} value={d.code}>
                                {docLabel(d.code, isFr)}
                              </option>
                            ))}
                          </select>
                        )}
                      </div>

                      {docsToRender.map(docItem => {
                        const uploaded = uploadedDocs.find(u => u.documentType === docItem.code);
                        const isUploading = uploadingDocCode === docItem.code;
                        const captureAttr = docItem.code === 'SELFIE' ? 'user' : 'environment';

                        return (
                          <div
                            key={docItem.code}
                            className="bg-[#F8FAFC] border border-[#E2E8F0] p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                          >
                            <div className="space-y-0.5 min-w-0">
                              <div className="font-bold text-[#0F172A] flex items-center gap-2">
                                {uploaded ? (
                                  <FileCheck2 className="w-4 h-4 text-emerald-600 shrink-0" />
                                ) : (
                                  <Upload className="w-4 h-4 text-[#2563EB] shrink-0" />
                                )}
                                <span className="truncate">{docLabel(docItem.code, isFr)}</span>
                              </div>
                              <div className="text-[11px] text-[#64748B] truncate">
                                {uploaded
                                  ? `${uploaded.fileName} (${Math.max(1, Math.round(uploaded.sizeBytes / 1024))} Ko)`
                                  : (isFr ? 'Aucun fichier envoyé pour le moment' : 'No file uploaded yet')}
                              </div>
                            </div>

                            <label className="inline-flex items-center justify-center gap-2 px-4 py-2 bg-white hover:bg-[#EFF6FF] text-[#2563EB] border border-[#2563EB] font-bold text-xs cursor-pointer shrink-0 min-h-[40px]">
                              {isUploading ? (
                                <>
                                  <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                                  <span>{isFr ? 'Envoi...' : 'Uploading...'}</span>
                                </>
                              ) : (
                                <>
                                  <Upload className="w-3.5 h-3.5" />
                                  <span>
                                    {uploaded
                                      ? (isFr ? 'Remplacer' : 'Replace')
                                      : docItem.code === 'SELFIE'
                                        ? (isFr ? 'Prendre un selfie / Photo' : 'Take Selfie / Upload')
                                        : (isFr ? 'Importer / Prendre photo' : 'Upload / Capture')}
                                  </span>
                                </>
                              )}
                              <input
                                type="file"
                                accept="image/jpeg,image/png,image/webp,application/pdf"
                                capture={docItem.code === 'SELFIE' || docItem.code === 'ID_CARD' ? captureAttr : undefined}
                                disabled={isUploading}
                                onChange={e => {
                                  const f = e.target.files?.[0];
                                  void handleUploadFile(docItem.code, f);
                                  e.target.value = '';
                                }}
                                className="hidden"
                              />
                            </label>
                          </div>
                        );
                      })}
                    </div>
                  );
                })}
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 border-t border-[#E2E8F0]">
                <div className="text-[11px] text-[#64748B]">
                  {areAllRequiredDocsUploaded
                    ? (isFr ? 'Toutes les pièces requises ont été transmises à Nexus.' : 'All required documents have been uploaded to Nexus.')
                    : (isFr ? 'Veuillez téléverser toutes les pièces obligatoires avant soumission.' : 'Please upload all required documents before submitting.')}
                </div>

                <button
                  type="button"
                  onClick={() => void handleSubmitKyc()}
                  disabled={busy || !areAllRequiredDocsUploaded}
                  className="px-5 py-2.5 bg-[#2563EB] hover:bg-[#1D4ED8] disabled:bg-slate-300 text-white font-bold text-xs inline-flex items-center justify-center gap-2 cursor-pointer disabled:cursor-not-allowed"
                >
                  {busy ? <RefreshCw className="w-4 h-4 animate-spin" /> : <CheckCircle2 className="w-4 h-4" />}
                  <span>{isFr ? 'Soumettre mon dossier à Nexus' : 'Submit Dossier to Nexus'}</span>
                </button>
              </div>
            </div>
          )}
        </section>
      )}

      {/* STATE 3: VERIFIED — NEXUS VIRTUAL CARDS DASHBOARD */}
      {isVerified && (
        <div className="space-y-5">
          {/* Issue New Virtual Card */}
          <section className="bg-white border border-[#E2E8F0] p-5 sm:p-6 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#E2E8F0] pb-3">
              <div>
                <h3 className="text-base font-display font-bold text-[#0F172A]">
                  {isFr ? 'Émettre une carte virtuelle Nexus' : 'Issue a Nexus Virtual Card'}
                </h3>
                <p className="text-xs text-[#64748B] mt-0.5">
                  {isFr
                    ? `Party actif vérifié (${kycProfile?.nexus_party_key}) · Conformité PCI DSS : les numéros complets et CVV s'affichent uniquement via l'espace sécurisé Nexus.`
                    : `Verified active party (${kycProfile?.nexus_party_key}) · PCI DSS compliant: full card number & CVV open exclusively via Nexus hosted view.`}
                </p>
              </div>
            </div>

            <form onSubmit={handleIssueCard} className="flex flex-col sm:flex-row items-stretch sm:items-end gap-3 text-xs">
              <label className="flex-1 space-y-1">
                <span className="font-bold text-[#475569]">
                  {isFr ? 'Nom du titulaire sur la carte *' : 'Cardholder Name on Card *'}
                </span>
                <input
                  required
                  value={newCardName}
                  onChange={e => setNewCardName(e.target.value)}
                  placeholder="Jean Christophe Nseke"
                  className="w-full px-3 py-2.5 border border-[#CBD5E1] bg-white focus:border-[#2563EB] outline-none"
                />
              </label>

              <button
                type="submit"
                disabled={busy}
                className="px-5 py-2.5 bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-bold text-xs inline-flex items-center justify-center gap-2 cursor-pointer shrink-0 min-h-[42px]"
              >
                {busy ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Plus className="w-4 h-4" />}
                <span>{isFr ? 'Créer ma carte virtuelle' : 'Create Virtual Card'}</span>
              </button>
            </form>
          </section>

          {/* PCI DSS Hosted View Modal */}
          {secureViewUrl && (
            <section className="bg-white border-2 border-[#2563EB] p-5 space-y-3">
              <div className="flex items-center justify-between gap-2 border-b border-[#E2E8F0] pb-2.5">
                <div className="text-xs font-bold text-[#0F172A]">
                  {isFr
                    ? `Affichage sécurisé PCI DSS — Carte #${secureViewCardId}`
                    : `PCI DSS Hosted Card View — Card #${secureViewCardId}`}
                </div>
                <div className="flex items-center gap-2">
                  <a
                    href={secureViewUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-1 bg-[#EFF6FF] text-[#2563EB] border border-[#BFDBFE] text-[11px] font-bold inline-flex items-center gap-1"
                  >
                    <span>{isFr ? 'Ouvrir dans un onglet' : 'Open in new tab'}</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSecureViewUrl(null);
                      setSecureViewCardId(null);
                    }}
                    className="px-3 py-1 bg-[#F1F5F9] text-[#475569] text-[11px] font-bold cursor-pointer"
                  >
                    {isFr ? 'Fermer' : 'Close'}
                  </button>
                </div>
              </div>
              <iframe
                src={secureViewUrl}
                title="Nexus PCI DSS Card Details"
                className="w-full h-72 border border-[#E2E8F0] bg-[#F8FAFC]"
                sandbox="allow-scripts allow-same-origin allow-forms"
              />
            </section>
          )}

          {/* Cards List */}
          <section className="bg-white border border-[#E2E8F0] p-5 sm:p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-3">
              <h3 className="text-base font-display font-bold text-[#0F172A]">
                {isFr ? 'Mes cartes virtuelles Nexus' : 'My Nexus Virtual Cards'} ({cards.length})
              </h3>
              <button
                type="button"
                onClick={() => void loadAll()}
                className="px-3 py-1 bg-[#F8FAFC] hover:bg-[#F1F5F9] border border-[#CBD5E1] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5 text-[#2563EB]" />
                <span>{isFr ? 'Actualiser' : 'Refresh'}</span>
              </button>
            </div>

            {cards.length === 0 ? (
              <div className="p-8 text-center text-xs text-[#64748B] border border-dashed border-[#CBD5E1]">
                {isFr
                  ? 'Aucune carte virtuelle émise pour le moment. Utilisez le formulaire ci-dessus pour créer votre première carte Nexus.'
                  : 'No virtual cards issued yet. Use the form above to create your first Nexus virtual card.'}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {cards.map(card => {
                  const isFrozen = card.status === 'FROZEN';
                  const isTerminated = card.status === 'TERMINATED' || card.status === 'IN_TERMINATION';

                  return (
                    <div key={card.card_id} className="border border-[#CBD5E1] bg-[#F8FAFC] p-4 space-y-4">
                      <div className="bg-[#0F172A] text-white p-4 space-y-4">
                        <div className="flex items-center justify-between text-[11px] text-slate-300">
                          <span>NEXUS VIRTUAL</span>
                          <span className="font-bold text-white">{card.status}</span>
                        </div>
                        <div className="text-lg font-mono font-bold tracking-widest tabular-nums">
                          •••• •••• •••• {card.last4}
                        </div>
                        <div className="flex items-center justify-between text-xs">
                          <span className="truncate font-bold">{card.card_name}</span>
                          <span className="tabular-nums text-slate-300">EXP {card.expiration_date || '--/--'}</span>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 text-xs">
                        <button
                          type="button"
                          disabled={busy || isTerminated}
                          onClick={() => void handleViewSecureDetails(card)}
                          className="flex-1 min-h-[40px] px-3 py-2 bg-[#2563EB] hover:bg-[#1D4ED8] disabled:bg-slate-300 text-white font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>{isFr ? 'Détails PCI DSS' : 'View PCI Details'}</span>
                        </button>

                        <button
                          type="button"
                          disabled={busy || isTerminated}
                          onClick={() => void handleFreezeToggle(card)}
                          className="min-h-[40px] px-3 py-2 bg-white hover:bg-[#F1F5F9] disabled:opacity-50 border border-[#CBD5E1] font-bold inline-flex items-center gap-1.5 cursor-pointer"
                        >
                          {isFrozen ? <Unlock className="w-3.5 h-3.5 text-[#2563EB]" /> : <Lock className="w-3.5 h-3.5 text-amber-600" />}
                          <span>{isFrozen ? (isFr ? 'Dégeler' : 'Unfreeze') : (isFr ? 'Geler' : 'Freeze')}</span>
                        </button>

                        {!isTerminated && (
                          confirmTerminateCardId === card.card_id ? (
                            <div className="w-full flex items-center justify-between gap-2 bg-rose-50 border border-rose-200 p-2">
                              <span className="text-[11px] text-rose-800 font-bold">
                                {isFr ? 'Confirmer la résiliation définitive ?' : 'Confirm permanent termination?'}
                              </span>
                              <div className="flex items-center gap-1.5">
                                <button
                                  type="button"
                                  onClick={() => void handleTerminateCard(card.card_id)}
                                  className="px-2.5 py-1 bg-rose-600 text-white text-[11px] font-bold cursor-pointer"
                                >
                                  {isFr ? 'Oui, résilier' : 'Terminate'}
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setConfirmTerminateCardId(null)}
                                  className="px-2.5 py-1 bg-white border border-[#CBD5E1] text-[11px] font-bold cursor-pointer"
                                >
                                  {isFr ? 'Annuler' : 'Cancel'}
                                </button>
                              </div>
                            </div>
                          ) : (
                            <button
                              type="button"
                              disabled={busy}
                              onClick={() => setConfirmTerminateCardId(card.card_id)}
                              className="min-h-[40px] px-3 py-2 bg-white hover:bg-rose-50 text-rose-700 border border-rose-200 font-bold inline-flex items-center gap-1 cursor-pointer"
                              title={isFr ? 'Résilier définitivement' : 'Terminate card'}
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                              <span>{isFr ? 'Résilier' : 'Terminate'}</span>
                            </button>
                          )
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </section>

          {/* Live Webhook Card Transactions */}
          <section className="bg-white border border-[#E2E8F0] p-5 sm:p-6 space-y-3">
            <h3 className="text-base font-display font-bold text-[#0F172A]">
              {isFr ? 'Transactions carte en temps réel (Webhooks Nexus)' : 'Live Card Transactions (Nexus Webhooks)'}
            </h3>

            {cardTransactions.length === 0 ? (
              <div className="p-6 text-center text-xs text-[#64748B] border border-[#E2E8F0]">
                {isFr
                  ? 'Aucune transaction en ligne enregistrée pour vos cartes Nexus pour le moment.'
                  : 'No online card transactions recorded yet.'}
              </div>
            ) : (
              <div className="overflow-x-auto border border-[#E2E8F0]">
                <table className="w-full text-left text-xs">
                  <thead className="bg-[#F8FAFC] border-b border-[#E2E8F0] text-[#475569]">
                    <tr>
                      <th className="py-2.5 px-3 font-bold">{isFr ? 'Marchand / Référence' : 'Merchant / Ref'}</th>
                      <th className="py-2.5 px-3 font-bold">{isFr ? 'Carte' : 'Card'}</th>
                      <th className="py-2.5 px-3 font-bold">{isFr ? 'Statut' : 'Status'}</th>
                      <th className="py-2.5 px-3 font-bold text-right">{isFr ? 'Montant Total' : 'Total Amount'}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E2E8F0]">
                    {cardTransactions.map(tx => (
                      <tr key={tx.event_id} className="hover:bg-[#F8FAFC]">
                        <td className="py-2.5 px-3">
                          <div className="font-bold text-[#0F172A]">{tx.reference || tx.transaction_name || 'POS'}</div>
                          <div className="text-[11px] text-[#64748B]">
                            {tx.merchant_country || '—'} · {new Date(tx.created_at).toLocaleString(isFr ? 'fr-FR' : 'en-US')}
                          </div>
                        </td>
                        <td className="py-2.5 px-3 tabular-nums">•••• {tx.last4}</td>
                        <td className="py-2.5 px-3 font-bold">{tx.status}</td>
                        <td className="py-2.5 px-3 text-right font-bold tabular-nums">
                          {Number(tx.total_amount ?? tx.base_amount ?? 0).toLocaleString(isFr ? 'fr-FR' : 'en-US')} {tx.currency_code || 'XAF'}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        </div>
      )}
    </div>
  );
};
