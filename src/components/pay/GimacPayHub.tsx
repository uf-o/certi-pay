import React, { useEffect, useMemo, useState } from 'react';
import QRCode from 'qrcode';
import {
  Landmark,
  Send,
  Search,
  QrCode,
  ShieldCheck,
  AlertTriangle,
  CheckCircle2,
  RefreshCw,
  ArrowRight,
  Copy,
  FileCode2,
  Building2,
  ScanLine,
  SlidersHorizontal,
  Award,
  Globe,
  Server,
  Zap,
  FileCheck2,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import { useApp } from '../../context/AppContext.js';
import { buildBeacEmvQr, parseBeacEmvQr, ParsedBeacQr } from '../../utils/beacQr.js';
import { Transaction } from '../../types.js';

type GimacSubView = 'operations' | 'directory' | 'beac_qr' | 'reconcile';

interface IntentFieldSpec {
  name: string;
  labelFr: string;
  labelEn: string;
  type: 'text' | 'number' | 'phone' | 'select' | 'account_type';
  required: boolean;
  placeholder?: string;
  defaultValue?: string;
  options?: Array<{ value: string; label: string }>;
  helpFr?: string;
}

interface IntentSpec {
  intent: string;
  category: string;
  titleFr: string;
  titleEn: string;
  descriptionFr: string;
  descriptionEn: string;
  direction: 'OUTBOUND_DEBIT' | 'INBOUND_CREDIT' | 'QUERY_ONLY';
  requiresAmount: boolean;
  fields: IntentFieldSpec[];
}

interface CategorySpec {
  id: string;
  labelFr: string;
  labelEn: string;
  count: number;
}

interface SpecFinding {
  id: number;
  titleFr: string;
  titleEn: string;
  severity: 'CRITIQUE' | 'IMPORTANT' | 'INFO';
  ruleFr: string;
  ruleEn: string;
}

interface CemacParticipant {
  id: string;
  name: string;
  country: string;
  countryCode: 'CM' | 'GA' | 'CG' | 'TD' | 'CF' | 'GQ';
  dialCode: string;
  type: 'BANQUE' | 'TRESOR_PUBLIC' | 'MOBILE_MONEY' | 'EMF_POSTE';
  defaultMemberCode: string;
  accountFormat: 'IBAN' | 'ACCOUNT' | 'WALLET' | 'CARD';
  supportsBeacQr: boolean;
}

interface InternalBeacQrPreset {
  id: string;
  name: string;
  memberCode: string;
  merchantId: string;
  city: string;
  countryCode: 'CM' | 'GA' | 'CG' | 'TD' | 'CF' | 'GQ';
  mcc: string;
  defaultAmountXaf: number;
  rafikiPointer: string;
  descriptionFr: string;
}

interface ScopeClassification {
  scope: 'INTERNAL_CERTIPAY_INSTANT' | 'EXTERNAL_CEMAC_CLEARING';
  reasonFr: string;
  reasonEn: string;
  matchedParticipant: CemacParticipant | null;
  rafikiPointer: string;
}

interface AgrementDiscoveryResponse {
  success: boolean;
  agrement: {
    entity: string;
    decisionNumber: string;
    registryNumber: string;
    classification: string;
    regulatoryFrameworks: string[];
    interoperability: {
      switchProtocol: string;
      currencyIsoNumeric: string;
      beacQrAid: string;
      openPaymentsProtocol: string;
      sovereignMemberCode: string;
    };
  };
  networkIdentity: {
    origin: string;
    wellKnownManifestUrl: string;
    agrementApiUrl: string;
    cloudRunService: string;
    region: string;
    detectedEgressIp: string | null;
    egressIpSource: string;
    egressCheckedAt: string | null;
    cloudNatStaticIpConfigured: boolean;
  };
  cloudNatBlueprint: {
    region: string;
    gcloudCommands: string;
  };
}

interface GimacStatusResponse {
  success: boolean;
  configured: boolean;
  mode?: 'SOVEREIGN_HYBRID' | 'GIMAC_DIRECT';
  rafikiActive?: boolean;
  memberId?: string;
  currencyCode: string;
  stats: {
    intentsCount: number;
    categoriesCount: number;
    banksCount: number;
    treasuriesCount: number;
    mnoCount: number;
    totalParticipants: number;
  };
}

const INTERNAL_MEMBER_CODES = new Set(['CP950', '99001', '00950', 'CERTIPAY']);
const INTERNAL_MERCHANT_IDS = new Set([
  '768960',
  'CERTIPAY',
  'CERTIPAY_POS',
  'CERTIPAY_POS_01',
  'MERCH001',
  'MERCH003',
  'SRV_001',
]);

export const GimacPayHub: React.FC = () => {
  const {
    currentUser,
    language,
    authFetch,
    addToast,
    refreshPayData,
    setShowGoogleAuthModal,
    setShowOfficialAgrementModal,
    setSelectedReceipt,
  } = useApp() as any;

  const isFr = language === 'fr';
  const [subView, setSubView] = useState<GimacSubView>('operations');

  // Catalogue, Status, Agrément & NAT Discovery state
  const [statusData, setStatusData] = useState<GimacStatusResponse | null>(null);
  const [categories, setCategories] = useState<CategorySpec[]>([]);
  const [intents, setIntents] = useState<IntentSpec[]>([]);
  const [specFindings, setSpecFindings] = useState<SpecFinding[]>([]);
  const [participants, setParticipants] = useState<CemacParticipant[]>([]);
  const [internalQrPresets, setInternalQrPresets] = useState<InternalBeacQrPreset[]>([]);
  const [agrementDiscovery, setAgrementDiscovery] = useState<AgrementDiscoveryResponse | null>(null);
  const [probingEgress, setProbingEgress] = useState(false);
  const [showNatBlueprint, setShowNatBlueprint] = useState(false);
  const [loadingCatalog, setLoadingCatalog] = useState(true);
  const [scopePreview, setScopePreview] = useState<ScopeClassification | null>(null);

  // Operations (24 Intents) state
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [selectedIntentId, setSelectedIntentId] = useState<string>('mobile_transfer');
  const [amountXaf, setAmountXaf] = useState<string>('5000');
  const [formValues, setFormValues] = useState<Record<string, string>>({});
  const [isSending, setIsSending] = useState(false);
  const [lastExecution, setLastExecution] = useState<any>(null);
  const [executionError, setExecutionError] = useState<{ code?: string; message: string } | null>(null);

  // Directory state
  const [dirSearch, setDirSearch] = useState('');
  const [dirCountry, setDirCountry] = useState<string>('ALL');
  const [dirType, setDirType] = useState<string>('ALL');

  // BEAC QR state
  const [qrMemberCode, setQrMemberCode] = useState('22001');
  const [qrMerchantId, setQrMerchantId] = useState('768960');
  const [qrMerchantName, setQrMerchantName] = useState('CERTIPAY MARCHAND');
  const [qrCity, setQrCity] = useState('DOUALA');
  const [qrCountry, setQrCountry] = useState<'CM' | 'GA' | 'CG' | 'TD' | 'CF' | 'GQ'>('CM');
  const [qrMcc, setQrMcc] = useState('5999');
  const [qrAmount, setQrAmount] = useState('15000');
  const [qrReference, setQrReference] = useState('FAC-2026-001');
  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const [qrDecodeInput, setQrDecodeInput] = useState<string>('');
  const [decodedQr, setDecodedQr] = useState<ParsedBeacQr | null>(null);

  // Reconciliation & /payment/update state
  const [gimacTransactions, setGimacTransactions] = useState<Transaction[]>([]);
  const [loadingTx, setLoadingTx] = useState(false);
  const [inquiryRef, setInquiryRef] = useState('');
  const [inquiryAcquirerRef, setInquiryAcquirerRef] = useState('');
  const [inquiryLoading, setInquiryLoading] = useState(false);
  const [inquiryResult, setInquiryResult] = useState<any>(null);

  const [updateIntent, setUpdateIntent] = useState('request_to_pay');
  const [updateState, setUpdateState] = useState<'ACCEPTED' | 'REJECTED' | 'CANCELLED' | 'REVERSED'>('ACCEPTED');
  const [updateAcquirerRef, setUpdateAcquirerRef] = useState('');
  const [updateVoucherCode, setUpdateVoucherCode] = useState('');
  const [updateRejectMsg, setUpdateRejectMsg] = useState('');
  const [updatingPayment, setUpdatingPayment] = useState(false);

  const fetcher = authFetch || fetch;

  const loadCatalogAndStatus = async () => {
    setLoadingCatalog(true);
    try {
      const [statusRes, catRes, agrRes] = await Promise.all([
        fetch('/api/gimac/status'),
        fetch('/api/gimac/catalog'),
        fetch('/api/gimac/agrement?probe=egress'),
      ]);
      if (statusRes.ok) {
        const st = await statusRes.json();
        setStatusData(st);
      }
      if (catRes.ok) {
        const cat = await catRes.json();
        setCategories(cat.categories || []);
        setIntents(cat.intents || []);
        setSpecFindings(cat.specFindings || []);
        setParticipants(cat.participants || []);
        setInternalQrPresets(cat.internalBeacQrPresets || []);
      }
      if (agrRes.ok) {
        const agr = await agrRes.json();
        setAgrementDiscovery(agr);
      }
    } catch (err) {
      console.error('Error loading GIMAC catalog:', err);
    } finally {
      setLoadingCatalog(false);
    }
  };

  const handleRefreshEgressIp = async () => {
    setProbingEgress(true);
    try {
      const res = await fetch('/api/gimac/agrement?probe=egress');
      if (res.ok) {
        const agr = await res.json();
        setAgrementDiscovery(agr);
        addToast(
          'info',
          'Identité réseau actualisée',
          agr?.networkIdentity?.detectedEgressIp
            ? `IP de sortie détectée : ${agr.networkIdentity.detectedEgressIp}`
            : 'Manifeste Agrément mis à jour.'
        );
      }
    } catch (_) {
      // Ignore network hiccup
    } finally {
      setProbingEgress(false);
    }
  };

  const loadGimacTransactions = async () => {
    if (!currentUser) return;
    setLoadingTx(true);
    try {
      const res = await fetcher('/api/gimac/transactions');
      if (res.ok) {
        const data = await res.json();
        setGimacTransactions(Array.isArray(data.transactions) ? data.transactions : []);
      }
    } catch (_) {
      // Ignore transient load failures
    } finally {
      setLoadingTx(false);
    }
  };

  useEffect(() => {
    void loadCatalogAndStatus();
  }, []);

  useEffect(() => {
    if (currentUser) {
      void loadGimacTransactions();
    }
  }, [currentUser?.id]);

  const activeIntent = useMemo(
    () => intents.find(i => i.intent === selectedIntentId) || intents[0] || null,
    [intents, selectedIntentId]
  );

  // Initialize field default values whenever intent changes
  useEffect(() => {
    if (!activeIntent) return;
    setFormValues(prev => {
      const next: Record<string, string> = {};
      for (const field of activeIntent.fields) {
        next[field.name] = prev[field.name] ?? field.defaultValue ?? '';
      }
      return next;
    });
  }, [activeIntent?.intent]);

  // Build EMVCo BEAC QR live
  const beacQrString = useMemo(
    () =>
      buildBeacEmvQr({
        memberCode: qrMemberCode,
        merchantId: qrMerchantId,
        merchantName: qrMerchantName,
        city: qrCity,
        countryCode: qrCountry,
        mcc: qrMcc,
        amountXaf: qrAmount ? Number(qrAmount) : undefined,
        reference: qrReference,
      }),
    [qrMemberCode, qrMerchantId, qrMerchantName, qrCity, qrCountry, qrMcc, qrAmount, qrReference]
  );

  // Live preview of routing scope (Internal Certi-Pay Instant vs External CEMAC Clearing)
  useEffect(() => {
    if (!activeIntent) return;
    let active = true;
    const timer = setTimeout(async () => {
      try {
        const res = await fetcher('/api/gimac/preview-scope', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            intent: activeIntent.intent,
            input: { ...formValues, amount: Number(amountXaf) || 0 },
          }),
        });
        if (res.ok && active) {
          const data = await res.json();
          if (data?.classification) {
            setScopePreview(data.classification);
          }
        }
      } catch (_) {
        // Fallback handled locally via localScopeFallback
      }
    }, 180);
    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [activeIntent?.intent, JSON.stringify(formValues), amountXaf, currentUser?.id]);

  const localScopeFallback: ScopeClassification = useMemo(() => {
    const tomember = String(formValues.tomember || '').trim().toUpperCase();
    const target = String(
      formValues.walletdestination || formValues.receivermobile || formValues.dstaccount || ''
    ).trim();
    const isInternal =
      INTERNAL_MEMBER_CODES.has(tomember) ||
      INTERNAL_MERCHANT_IDS.has(target.toUpperCase()) ||
      target.startsWith('@') ||
      /^CR-\d{4,}$/i.test(target);
    const matched = participants.find(p => p.defaultMemberCode.toUpperCase() === tomember) || null;
    if (isInternal) {
      return {
        scope: 'INTERNAL_CERTIPAY_INSTANT',
        reasonFr: 'Circuit interne Certi-Pay / QR BEAC interne : règlement atomique immédiat (ACCEPTED).',
        reasonEn: 'Internal Certi-Pay / BEAC QR route: instant atomic settlement (ACCEPTED).',
        matchedParticipant: null,
        rafikiPointer: '$certi-pay.app/ledger',
      };
    }
    return {
      scope: 'EXTERNAL_CEMAC_CLEARING',
      reasonFr: matched
        ? `Cible externe : ${matched.name} (${matched.country}, membre ${matched.defaultMemberCode}). Ordre sécurisé en file de compensation GIMAC (PENDING).`
        : `Participant CEMAC externe (${tomember || 'switch'}). Ordre sécurisé en compensation (PENDING).`,
      reasonEn: 'External CEMAC clearing queue (PENDING).',
      matchedParticipant: matched,
      rafikiPointer: `$certi-pay.app/clearing/gimac/${tomember || 'cemac'}`,
    };
  }, [formValues, participants]);

  const effectiveScope = scopePreview || localScopeFallback;

  const isBeacQrInternal = useMemo(() => {
    return (
      INTERNAL_MEMBER_CODES.has(qrMemberCode.trim().toUpperCase()) ||
      INTERNAL_MERCHANT_IDS.has(qrMerchantId.trim().toUpperCase())
    );
  }, [qrMemberCode, qrMerchantId]);

  useEffect(() => {
    let active = true;
    QRCode.toDataURL(beacQrString, { width: 240, margin: 1, errorCorrectionLevel: 'M' })
      .then(url => {
        if (active) setQrDataUrl(url);
      })
      .catch(() => {
        if (active) setQrDataUrl('');
      });
    return () => {
      active = false;
    };
  }, [beacQrString]);

  const filteredIntents = useMemo(() => {
    if (selectedCategory === 'ALL') return intents;
    return intents.filter(i => i.category === selectedCategory);
  }, [intents, selectedCategory]);

  const filteredParticipants = useMemo(() => {
    const q = dirSearch.trim().toLowerCase();
    return participants.filter(p => {
      const matchCountry = dirCountry === 'ALL' || p.countryCode === dirCountry;
      const matchType = dirType === 'ALL' || p.type === dirType;
      const matchSearch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.defaultMemberCode.includes(q) ||
        p.country.toLowerCase().includes(q);
      return matchCountry && matchType && matchSearch;
    });
  }, [participants, dirSearch, dirCountry, dirType]);

  const handleExecuteIntent = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser) {
      setShowGoogleAuthModal(true);
      return;
    }
    if (!activeIntent) return;

    setIsSending(true);
    setExecutionError(null);
    setLastExecution(null);

    try {
      const inputPayload: Record<string, any> = { ...formValues };
      if (activeIntent.requiresAmount) {
        inputPayload.amount = Number(amountXaf);
      }

      const res = await fetcher('/api/gimac/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ intent: activeIntent.intent, input: inputPayload }),
      });

      const data = await res.json();
      if (res.status === 200 || res.status === 202) {
        setLastExecution(data);
        if (data.issuertrxref) setInquiryRef(String(data.issuertrxref));
        await Promise.all([refreshPayData?.(), loadGimacTransactions()]);
        if (data.receipt) {
          setSelectedReceipt?.(data.receipt);
        }
        addToast(
          data.gimacState === 'PENDING' ? 'info' : 'success',
          `GIMACPAY • ${data.gimacState || 'OK'}`,
          data.message || `Réf : ${data.issuertrxref}`
        );
      } else {
        setExecutionError({ code: data.code, message: data.error || 'Rejet GIMACPAY' });
        await loadGimacTransactions();
        addToast('error', `GIMACPAY (${res.status})`, data.error || 'Opération non aboutie');
      }
    } catch (err: any) {
      setExecutionError({ message: err?.message || 'Erreur réseau lors de l’appel GIMACPAY.' });
    } finally {
      setIsSending(false);
    }
  };

  const handleRunInquiry = async (customRef?: string) => {
    if (!currentUser) {
      setShowGoogleAuthModal(true);
      return;
    }
    const targetRef = (customRef ?? inquiryRef).trim();
    if (!targetRef && !inquiryAcquirerRef.trim()) {
      addToast('error', 'Référence requise', 'Saisissez un issuertrxref ou acquirertrxref.');
      return;
    }
    setInquiryLoading(true);
    setInquiryResult(null);
    try {
      const body: Record<string, any> = { asissuer: true };
      if (targetRef) body.issuertrxref = targetRef;
      if (inquiryAcquirerRef.trim()) body.acquirertrxref = inquiryAcquirerRef.trim();

      const res = await fetcher('/api/gimac/inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });
      const data = await res.json();
      setInquiryResult({ httpStatus: res.status, ...data });
      if (res.ok) {
        await Promise.all([refreshPayData?.(), loadGimacTransactions()]);
      }
    } catch (err: any) {
      setInquiryResult({ success: false, error: err?.message });
    } finally {
      setInquiryLoading(false);
    }
  };

  const handleRunUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser) {
      setShowGoogleAuthModal(true);
      return;
    }
    setUpdatingPayment(true);
    try {
      const res = await fetcher('/api/gimac/update', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          intent: updateIntent,
          state: updateState,
          acquirertrxref: updateAcquirerRef.trim() || undefined,
          vouchercode: updateVoucherCode.trim() || undefined,
          issuertrxref: inquiryRef.trim() || undefined,
          rejectmessage: updateRejectMsg.trim() || undefined,
        }),
      });
      const data = await res.json();
      setInquiryResult({ httpStatus: res.status, updateResponse: data });
      if (res.ok) {
        addToast('success', '/payment/update OK', `Statut ${updateState} transmis à GIMACPAY.`);
      } else {
        addToast('error', `/payment/update (${res.status})`, data.error || 'Échec de mise à jour.');
      }
    } catch (err: any) {
      addToast('error', 'Erreur /payment/update', err?.message || 'Erreur réseau');
    } finally {
      setUpdatingPayment(false);
    }
  };

  const routeToParticipant = (p: CemacParticipant) => {
    const nextIntent =
      p.type === 'MOBILE_MONEY' || p.type === 'EMF_POSTE' ? 'mobile_transfer' : 'wallet_to_account';
    setSelectedIntentId(nextIntent);
    setFormValues(prev => ({
      ...prev,
      tomember: p.defaultMemberCode,
      description: `Virement GIMAC vers ${p.name}`,
    }));
    setSubView('operations');
    addToast('info', p.name, `Code membre GIMAC ${p.defaultMemberCode} (${p.country}) pré-rempli.`);
  };

  const applyBeacQrToIntent = (parsed: ParsedBeacQr) => {
    setSelectedIntentId('merchant_purchase');
    if (parsed.amountXaf && parsed.amountXaf > 0) {
      setAmountXaf(String(parsed.amountXaf));
    }
    setFormValues(prev => ({
      ...prev,
      walletsource: prev.walletsource || currentUser?.code || currentUser?.username || '237699947943',
      tomember: parsed.memberCode || prev.tomember || 'CP950',
      walletdestination: parsed.merchantId || prev.walletdestination || '',
      description: parsed.merchantName
        ? `QR BEAC ${parsed.merchantName}${parsed.reference ? ` (${parsed.reference})` : ''}`
        : 'Paiement QR Communautaire BEAC',
    }));
    setSubView('operations');
    addToast('success', 'QR BEAC chargé', 'Les champs merchant_purchase ont été pré-remplis.');
  };

  const handleDecodeQr = () => {
    const source = qrDecodeInput.trim() || beacQrString;
    const parsed = parseBeacEmvQr(source);
    setDecodedQr(parsed);
  };

  const copyString = (txt: string, label: string) => {
    try {
      navigator.clipboard.writeText(txt);
      addToast('success', `${label} copié`, txt);
    } catch (_) {}
  };

  return (
    <div className="space-y-5 font-mono">
      {/* Header Architecture GIMACPAY CEMAC */}
      <section className="bg-white border border-[#E2E8F0] p-5 sm:p-6">
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4 pb-4">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-2 py-0.5 bg-[#0F172A] text-white text-[10px] font-bold uppercase tracking-widest">
                GIMACPAY SWITCH CEMAC • OPENAPI v1.10
              </span>
              <span className="px-2 py-0.5 bg-[#ECFDF5] text-[#047857] border border-[#A7F3D0] text-[10px] font-bold uppercase">
                {statusData?.mode === 'GIMAC_DIRECT'
                  ? 'ACTIF • SWITCH DIRECT GIMACPAY'
                  : 'ACTIF • MOTEUR SOUVERAIN HYBRIDE (RAFIKI + GRAND LIVRE)'}
              </span>
              <span className="px-2 py-0.5 bg-[#EFF6FF] text-[#2563EB] border border-[#BFDBFE] text-[10px] font-bold uppercase">
                DEVISE ISO 4217 : "950" (XAF)
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-display font-black text-[#0F172A] uppercase tracking-tight">
              {isFr
                ? 'Passerelle Officielle GIMACPAY — 24 Intents & QR Communautaire BEAC'
                : 'Official GIMACPAY Switch — 24 Intents & BEAC Community QR'}
            </h2>
            <p className="text-xs text-[#475569] max-w-3xl leading-relaxed">
              {isFr
                ? 'Routage hybride immédiat sans aucune clé API requise : les transferts Certi-Pay & QR BEAC internes règlent instantanément (ACCEPTED) via le Grand Livre ACID + Rafiki Open Payments, tandis que les 79 banques, Trésors et opérateurs Mobile Money CEMAC externes utilisent la file de compensation protégée anti-double débit.'
                : 'Immediate sovereign hybrid routing with zero API key prompts: internal Certi-Pay wallets and internal BEAC QR settle instantaneously via Ledger + Rafiki, while 79 external CEMAC institutions use the protected clearing queue.'}
            </p>
          </div>

          <div className="text-left lg:text-right shrink-0 space-y-1">
            <div className="text-[11px] font-bold uppercase text-[#0F172A] tabular-nums">
              {statusData
                ? `${statusData.stats.intentsCount} intents · ${statusData.stats.banksCount} banques · ${statusData.stats.treasuriesCount} trésors · ${statusData.stats.mnoCount} MNO/EMF`
                : 'Référentiel GIMACPAY CEMAC'}
            </div>
            <div className="text-[10px] text-[#64748B]">
              {isFr ? '6 pays CEMAC · Standard QR BEAC · Code Membre CP950' : '6 CEMAC countries · BEAC QR · Member CP950'}
            </div>
          </div>
        </div>

        {/* Public Agrément & Cloud Run / NAT IP Identity Bar */}
        <div className="mt-1 mb-4 p-3.5 bg-[#F8FAFC] border border-[#E2E8F0] space-y-3">
          <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-3">
            <div className="space-y-1 min-w-0">
              <div className="flex flex-wrap items-center gap-2 text-[10px] font-bold uppercase text-[#0F172A]">
                <Award className="w-3.5 h-3.5 text-[#2563EB] shrink-0" />
                <span>Agrément Officiel publié pour vérification GIMAC : Décision N° 2026/FINTECH/CP-0091-AG</span>
                <span className="px-1.5 py-0.5 bg-white border border-[#CBD5E1] text-[#0F172A]">
                  AG-CP-7777-2026/ACID
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-[#475569]">
                <span className="flex items-center gap-1.5">
                  <Server className="w-3.5 h-3.5 text-[#64748B]" />
                  <span>Cloud Run ({agrementDiscovery?.networkIdentity?.region || 'europe-west3'})</span>
                </span>
                <span className="flex items-center gap-1.5 tabular-nums">
                  <Globe className="w-3.5 h-3.5 text-[#2563EB]" />
                  <span>
                    IP Sortie détectée :{' '}
                    <strong className="text-[#0F172A]">
                      {agrementDiscovery?.networkIdentity?.detectedEgressIp || 'Détection en cours...'}
                    </strong>
                  </span>
                </span>
                <span>
                  Point public : <code className="text-[#0F172A] font-semibold">/.well-known/gimac-participant.json</code>
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setShowOfficialAgrementModal?.(true)}
                className="px-3 py-1.5 bg-[#0F172A] hover:bg-[#1E293B] text-white text-[10px] font-bold uppercase flex items-center gap-1.5 cursor-pointer"
              >
                <Award className="w-3.5 h-3.5" />
                <span>Consulter l’Agrément</span>
              </button>
              <button
                type="button"
                onClick={() =>
                  copyString(
                    agrementDiscovery?.networkIdentity?.wellKnownManifestUrl ||
                      `${window.location.origin}/.well-known/gimac-participant.json`,
                    'URL Manifeste Agrément'
                  )
                }
                className="px-3 py-1.5 bg-white hover:bg-[#EFF6FF] border border-[#CBD5E1] text-[#0F172A] text-[10px] font-bold uppercase flex items-center gap-1.5 cursor-pointer"
              >
                <Copy className="w-3 h-3 text-[#2563EB]" />
                <span>Copier URL Manifeste GIMAC</span>
              </button>
              <button
                type="button"
                onClick={() => setShowNatBlueprint(v => !v)}
                className="px-3 py-1.5 bg-white hover:bg-[#EFF6FF] border border-[#CBD5E1] text-[#0F172A] text-[10px] font-bold uppercase flex items-center gap-1.5 cursor-pointer"
              >
                {showNatBlueprint ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                <span>Cloud NAT IP Statique & Whitelist</span>
              </button>
            </div>
          </div>

          {showNatBlueprint && (
            <div className="pt-3 border-t border-[#E2E8F0] grid grid-cols-1 lg:grid-cols-12 gap-3 text-xs">
              <div className="lg:col-span-5 bg-white border border-[#E2E8F0] p-3 space-y-2">
                <div className="text-[10px] font-bold uppercase text-[#2563EB]">
                  Identité technique & Découverte automatique GIMAC
                </div>
                <p className="text-[11px] text-[#475569] leading-relaxed">
                  Votre agrément COBAC / CEMAC et l’adresse IP de sortie Cloud Run sont exposés publiquement sur{' '}
                  <code>/.well-known/gimac-participant.json</code> et <code>/api/gimac/agrement</code> afin que
                  GIMAC puisse vérifier vos références réglementaires et autoriser votre IP sans action manuelle de
                  saisie secrète dans l’application.
                </p>
                <div className="text-[10px] space-y-1 text-[#0F172A] pt-1 border-t border-[#E2E8F0]">
                  <div>
                    Service : <strong>{agrementDiscovery?.networkIdentity?.cloudRunService || 'certi-pay'}</strong>
                  </div>
                  <div>
                    Source IP : <strong>{agrementDiscovery?.networkIdentity?.egressIpSource || 'cloud_run_egress_probe'}</strong>
                  </div>
                  <div>
                    IP Cloud NAT Statique dédiée :{' '}
                    <strong>
                      {agrementDiscovery?.networkIdentity?.cloudNatStaticIpConfigured
                        ? `ACTIVE (${agrementDiscovery?.networkIdentity?.detectedEgressIp})`
                        : 'Prête à être figée via le blueprint ci-contre'}
                    </strong>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleRefreshEgressIp}
                  disabled={probingEgress}
                  className="px-2.5 py-1 bg-[#EFF6FF] border border-[#BFDBFE] text-[#2563EB] text-[10px] font-bold uppercase flex items-center gap-1.5 cursor-pointer"
                >
                  <RefreshCw className={`w-3 h-3 ${probingEgress ? 'animate-spin' : ''}`} />
                  <span>Actualiser l’IP de sortie live</span>
                </button>
              </div>
              <div className="lg:col-span-7 bg-[#0F172A] text-slate-100 p-3 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-bold uppercase text-blue-300">
                    Blueprint Cloud NAT IP Statique ({agrementDiscovery?.cloudNatBlueprint?.region || 'europe-west3'})
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      copyString(
                        agrementDiscovery?.cloudNatBlueprint?.gcloudCommands || '',
                        'Commandes Cloud NAT'
                      )
                    }
                    className="px-2 py-0.5 bg-slate-800 hover:bg-slate-700 text-white text-[10px] font-bold uppercase cursor-pointer"
                  >
                    Copier gcloud
                  </button>
                </div>
                <pre className="text-[10px] text-emerald-300 overflow-x-auto leading-relaxed">
                  {agrementDiscovery?.cloudNatBlueprint?.gcloudCommands ||
                    'Chargement du blueprint Cloud NAT...'}
                </pre>
              </div>
            </div>
          )}
        </div>

        {/* Sub-navigation tabs inside GIMAC Hub */}
        <div className="mt-4 pt-3 border-t border-[#E2E8F0] grid grid-cols-2 lg:grid-cols-4 gap-2">
          {[
            {
              id: 'operations' as GimacSubView,
              label: isFr ? '24 Intents GIMAC' : '24 GIMAC Intents',
              sub: isFr ? 'Exécution & send_and_resolve' : 'Execution & send_and_resolve',
              icon: Send,
            },
            {
              id: 'directory' as GimacSubView,
              label: isFr ? '59 Banques & Mobile Money' : '59 Banks & MNOs',
              sub: isFr ? 'Répertoire CEMAC 6 pays' : '6-country CEMAC directory',
              icon: Building2,
            },
            {
              id: 'beac_qr' as GimacSubView,
              label: isFr ? 'QR Code BEAC' : 'BEAC Community QR',
              sub: isFr ? 'EMVCo Tag 26 • Devise 950' : 'EMVCo Tag 26 • ISO 950',
              icon: QrCode,
            },
            {
              id: 'reconcile' as GimacSubView,
              label: isFr ? '/inquiry, /update & Spec' : '/inquiry, /update & Spec',
              sub: isFr ? 'Anti-double débit & 6 règles' : 'Reconciliation & 6 rules',
              icon: ShieldCheck,
            },
          ].map(tab => {
            const Icon = tab.icon;
            const active = subView === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSubView(tab.id)}
                className={`p-3 border text-left transition-colors cursor-pointer flex items-start gap-2.5 ${
                  active
                    ? 'bg-[#2563EB] text-white border-[#2563EB]'
                    : 'bg-[#F8FAFC] hover:bg-white text-[#0F172A] border-[#E2E8F0] hover:border-[#94A3B8]'
                }`}
              >
                <Icon className={`w-4 h-4 shrink-0 mt-0.5 ${active ? 'text-white' : 'text-[#2563EB]'}`} />
                <div className="min-w-0">
                  <div className="text-[11px] font-bold uppercase truncate">{tab.label}</div>
                  <div className={`text-[10px] truncate ${active ? 'text-blue-100' : 'text-[#64748B]'}`}>
                    {tab.sub}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* SUB-VIEW 1: 24 INTENTS EXECUTION WORKBENCH */}
      {subView === 'operations' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Left: Category & 24 Intents Selector */}
          <aside className="lg:col-span-5 bg-white border border-[#E2E8F0] p-4 space-y-3">
            <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-2.5">
              <div className="text-xs font-bold uppercase text-[#0F172A]">
                {isFr ? '24 Opérations GIMACPAY (Intents)' : '24 GIMACPAY Operations'}
              </div>
              <span className="text-[10px] text-[#64748B] tabular-nums">
                {filteredIntents.length} / {intents.length}
              </span>
            </div>

            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => setSelectedCategory('ALL')}
                className={`px-2 py-1 text-[10px] font-bold uppercase border cursor-pointer ${
                  selectedCategory === 'ALL'
                    ? 'bg-[#0F172A] text-white border-[#0F172A]'
                    : 'bg-[#F8FAFC] text-[#475569] border-[#E2E8F0]'
                }`}
              >
                Tous ({intents.length})
              </button>
              {categories.map(cat => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-2 py-1 text-[10px] font-bold uppercase border cursor-pointer ${
                    selectedCategory === cat.id
                      ? 'bg-[#2563EB] text-white border-[#2563EB]'
                      : 'bg-[#F8FAFC] text-[#475569] border-[#E2E8F0]'
                  }`}
                >
                  {cat.labelFr} ({cat.count})
                </button>
              ))}
            </div>

            <div className="max-h-[540px] overflow-y-auto divide-y divide-[#E2E8F0] border border-[#E2E8F0]">
              {loadingCatalog ? (
                <div className="p-4 text-xs text-[#64748B]">Chargement des 24 intents...</div>
              ) : (
                filteredIntents.map(item => {
                  const isSelected = activeIntent?.intent === item.intent;
                  return (
                    <button
                      key={item.intent}
                      type="button"
                      onClick={() => {
                        setSelectedIntentId(item.intent);
                        setExecutionError(null);
                        setLastExecution(null);
                      }}
                      className={`w-full text-left p-3 transition-colors cursor-pointer ${
                        isSelected ? 'bg-[#EFF6FF] border-l-4 border-l-[#2563EB]' : 'bg-white hover:bg-[#F8FAFC]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-bold text-[#0F172A]">{item.titleFr}</span>
                        <span
                          className={`text-[9px] font-bold px-1.5 py-0.5 uppercase shrink-0 ${
                            item.direction === 'OUTBOUND_DEBIT'
                              ? 'bg-[#FEF2F2] text-[#B91C1C]'
                              : item.direction === 'INBOUND_CREDIT'
                              ? 'bg-[#ECFDF5] text-[#047857]'
                              : 'bg-[#F1F5F9] text-[#475569]'
                          }`}
                        >
                          {item.direction === 'OUTBOUND_DEBIT'
                            ? 'Débit XAF'
                            : item.direction === 'INBOUND_CREDIT'
                            ? 'Crédit XAF'
                            : 'Requête'}
                        </span>
                      </div>
                      <div className="mt-1 text-[10px] text-[#2563EB] font-semibold">{item.intent}</div>
                    </button>
                  );
                })
              )}
            </div>
          </aside>

          {/* Right: Dynamic Form + Live Execution */}
          <section className="lg:col-span-7 bg-white border border-[#E2E8F0] p-5 space-y-4">
            {activeIntent && (
              <>
                <div className="border-b border-[#E2E8F0] pb-3 flex flex-col sm:flex-row sm:items-start justify-between gap-2">
                  <div>
                    <div className="text-[10px] font-bold uppercase text-[#2563EB]">
                      INTENT : {activeIntent.intent}
                    </div>
                    <h3 className="text-lg font-display font-black text-[#0F172A] mt-0.5">
                      {activeIntent.titleFr}
                    </h3>
                    <p className="text-xs text-[#64748B] mt-1">{activeIntent.descriptionFr}</p>
                  </div>
                  <div className="flex flex-wrap gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedIntentId('merchant_purchase');
                        setAmountXaf('15000');
                        setFormValues({
                          walletsource: currentUser?.code || currentUser?.username || '237699947943',
                          tomember: 'CP950',
                          walletdestination: '768960',
                          description: 'Achat QR BEAC Interne Certi-Pay',
                        });
                      }}
                      className="px-2.5 py-1.5 bg-[#ECFDF5] hover:bg-[#D1FAE5] border border-[#A7F3D0] text-[10px] font-bold uppercase text-[#047857] cursor-pointer"
                    >
                      Cible Interne (CP950)
                    </button>
                    <button
                      type="button"
                      onClick={() => setSubView('directory')}
                      className="px-2.5 py-1.5 bg-[#F8FAFC] hover:bg-[#EFF6FF] border border-[#CBD5E1] text-[10px] font-bold uppercase text-[#0F172A] cursor-pointer"
                    >
                      Choisir Banque / MNO
                    </button>
                  </div>
                </div>

                <form onSubmit={handleExecuteIntent} className="space-y-3.5">
                  {activeIntent.requiresAmount && (
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 bg-[#F8FAFC] border border-[#E2E8F0] p-3">
                      <div className="sm:col-span-2">
                        <label className="block text-[10px] font-bold uppercase text-[#0F172A] mb-1">
                          Montant (FCFA / XAF) *
                        </label>
                        <input
                          type="number"
                          min="1"
                          step="1"
                          required
                          value={amountXaf}
                          onChange={e => setAmountXaf(e.target.value)}
                          className="w-full px-3 py-2 bg-white border border-[#CBD5E1] text-sm font-bold tabular-nums focus:outline-none focus:border-[#2563EB]"
                          placeholder="Ex: 5000"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold uppercase text-[#64748B] mb-1">
                          Code Devise GIMAC
                        </label>
                        <div className="px-3 py-2 bg-[#EFF6FF] border border-[#BFDBFE] text-sm font-bold text-[#1E3A8A] tabular-nums">
                          "950" (XAF)
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {activeIntent.fields.map(field => (
                      <div
                        key={field.name}
                        className={field.name === 'description' || field.name === 'bill_refs' ? 'sm:col-span-2' : ''}
                      >
                        <label className="block text-[10px] font-bold uppercase text-[#0F172A] mb-1">
                          {field.labelFr} {field.required && <span className="text-[#DC2626]">*</span>}
                        </label>
                        {field.options ? (
                          <select
                            value={formValues[field.name] ?? field.defaultValue ?? ''}
                            onChange={e =>
                              setFormValues(prev => ({ ...prev, [field.name]: e.target.value }))
                            }
                            required={field.required}
                            className="w-full px-3 py-2 bg-white border border-[#CBD5E1] text-xs focus:outline-none focus:border-[#2563EB]"
                          >
                            {field.options.map(opt => (
                              <option key={opt.value} value={opt.value}>
                                {opt.label}
                              </option>
                            ))}
                          </select>
                        ) : (
                          <input
                            type={field.type === 'number' ? 'number' : 'text'}
                            required={field.required}
                            value={formValues[field.name] ?? ''}
                            onChange={e =>
                              setFormValues(prev => ({ ...prev, [field.name]: e.target.value }))
                            }
                            placeholder={field.placeholder}
                            className="w-full px-3 py-2 bg-white border border-[#CBD5E1] text-xs focus:outline-none focus:border-[#2563EB]"
                          />
                        )}
                        {field.helpFr && (
                          <p className="text-[10px] text-[#64748B] mt-0.5">{field.helpFr}</p>
                        )}
                      </div>
                    ))}
                  </div>

                  {/* Live Scope Classification Banner (Internal Certi-Pay Instant vs External CEMAC Clearing) */}
                  <div
                    className={`p-3 border text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-2 ${
                      effectiveScope.scope === 'INTERNAL_CERTIPAY_INSTANT'
                        ? 'bg-[#ECFDF5] border-[#A7F3D0] text-[#065F46]'
                        : 'bg-[#F8FAFC] border-[#CBD5E1] text-[#0F172A]'
                    }`}
                  >
                    <div className="space-y-0.5">
                      <div className="font-bold uppercase text-[10px] flex items-center gap-1.5">
                        {effectiveScope.scope === 'INTERNAL_CERTIPAY_INSTANT' ? (
                          <Zap className="w-3.5 h-3.5 text-[#059669]" />
                        ) : (
                          <Landmark className="w-3.5 h-3.5 text-[#2563EB]" />
                        )}
                        <span>
                          {effectiveScope.scope === 'INTERNAL_CERTIPAY_INSTANT'
                            ? 'RÈGLEMENT IMMÉDIAT (CIRCUIT INTERNE CERTI-PAY / QR BEAC INTERNE)'
                            : 'COMPENSATION INTERBANCAIRE CEMAC (PARTICIPANT EXTERNE)'}
                        </span>
                      </div>
                      <p className="text-[11px] leading-snug">{effectiveScope.reasonFr}</p>
                    </div>
                    <div className="text-[10px] font-semibold shrink-0 text-right">
                      <div>Rail Rafiki :</div>
                      <code className="text-[#0F172A]">{effectiveScope.rafikiPointer}</code>
                    </div>
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t border-[#E2E8F0]">
                    <div className="text-[10px] text-[#64748B]">
                      Pipeline : <code className="text-[#0F172A]">POST /payment/send</code> →{' '}
                      <code className="text-[#0F172A]">Rafiki / Grand Livre</code> →{' '}
                      <code className="text-[#0F172A]">POST /payment/inquiry</code>
                    </div>
                    <button
                      type="submit"
                      disabled={isSending}
                      className="px-5 py-2.5 bg-[#2563EB] hover:bg-[#1D4ED8] disabled:opacity-60 text-white text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer"
                    >
                      {isSending ? (
                        <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                      ) : (
                        <Send className="w-3.5 h-3.5" />
                      )}
                      <span>
                        {isSending ? 'Exécution en cours...' : 'Exécuter l’opération GIMACPAY'}
                      </span>
                    </button>
                  </div>
                </form>

                {/* Real Error / Rejection / Config Diagnostic Output */}
                {executionError && (
                  <div className="p-3.5 bg-[#FEF2F2] border border-[#FECACA] text-xs text-[#991B1B] space-y-1">
                    <div className="font-bold uppercase flex items-center gap-2">
                      <AlertTriangle className="w-4 h-4 shrink-0" />
                      <span>
                        {executionError.code || 'ERREUR GIMACPAY'}
                      </span>
                    </div>
                    <p className="leading-relaxed">{executionError.message}</p>
                  </div>
                )}

                {/* Real Execution / Pending Reconciliation Output */}
                {lastExecution && (
                  <div
                    className={`p-4 border text-xs space-y-2 ${
                      lastExecution.gimacState === 'ACCEPTED'
                        ? 'bg-[#ECFDF5] border-[#A7F3D0] text-[#065F46]'
                        : lastExecution.gimacState === 'PENDING' || lastExecution.stateUnknown
                        ? 'bg-[#FFFBEB] border-[#FDE68A] text-[#92400E]'
                        : 'bg-[#FEF2F2] border-[#FECACA] text-[#991B1B]'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 font-bold uppercase">
                      <span>
                        Statut : {lastExecution.gimacState || 'PENDING'} •{' '}
                        {lastExecution.scope === 'INTERNAL_CERTIPAY_INSTANT'
                          ? 'Circuit Interne Immédiat'
                          : 'Compensation CEMAC Externe'}
                      </span>
                      <span className="tabular-nums">issuertrxref : {lastExecution.issuertrxref}</span>
                    </div>
                    <p>{lastExecution.message || lastExecution.error}</p>
                    {lastExecution.rafikiWalletAddress && (
                      <div className="text-[10px] opacity-90">
                        Wallet Open Payments / Rafiki : <code>{lastExecution.rafikiWalletAddress}</code>
                      </div>
                    )}
                    <div className="flex flex-wrap gap-2 pt-1">
                      {lastExecution.receipt && (
                        <button
                          type="button"
                          onClick={() => setSelectedReceipt?.(lastExecution.receipt)}
                          className="px-3 py-1.5 bg-[#059669] text-white text-[10px] font-bold uppercase flex items-center gap-1.5 cursor-pointer"
                        >
                          <FileCheck2 className="w-3.5 h-3.5" />
                          <span>Ouvrir le reçu officiel</span>
                        </button>
                      )}
                      {lastExecution.issuertrxref && lastExecution.gimacState === 'PENDING' && (
                        <button
                          type="button"
                          onClick={() => handleRunInquiry(lastExecution.issuertrxref)}
                          className="px-3 py-1.5 bg-[#0F172A] text-white text-[10px] font-bold uppercase cursor-pointer"
                        >
                          Interroger /payment/inquiry
                        </button>
                      )}
                      {lastExecution.issuertrxref && lastExecution.gimacState === 'PENDING' && (
                        <button
                          type="button"
                          onClick={() => {
                            setInquiryRef(String(lastExecution.issuertrxref));
                            setUpdateIntent(activeIntent.intent);
                            setUpdateAcquirerRef(String(lastExecution.payment?.acquirertrxref || ''));
                            setSubView('reconcile');
                          }}
                          className="px-3 py-1.5 bg-white border border-[#CBD5E1] text-[#0F172A] text-[10px] font-bold uppercase cursor-pointer"
                        >
                          Clôturer via /payment/update
                        </button>
                      )}
                    </div>
                  </div>
                )}

                {/* Live JSON Payload Preview */}
                <details className="border border-[#E2E8F0] bg-[#F8FAFC] p-3">
                  <summary className="text-[10px] font-bold uppercase text-[#475569] cursor-pointer flex items-center gap-1.5">
                    <FileCode2 className="w-3.5 h-3.5 text-[#2563EB]" />
                    <span>Aperçu des paramètres préparés pour OpenAPI v1.10 (currency="950")</span>
                  </summary>
                  <pre className="mt-2 p-2.5 bg-[#0F172A] text-emerald-300 text-[10px] overflow-x-auto">
                    {JSON.stringify(
                      {
                        intent: activeIntent.intent,
                        ...(activeIntent.requiresAmount
                          ? { amount: Number(amountXaf) || 0, currency: '950' }
                          : {}),
                        ...formValues,
                      },
                      null,
                      2
                    )}
                  </pre>
                </details>
              </>
            )}
          </section>
        </div>
      )}

      {/* SUB-VIEW 2: CEMAC DIRECTORY (59 BANKS + 6 TREASURIES + MNO) */}
      {subView === 'directory' && (
        <section className="bg-white border border-[#E2E8F0] p-5 space-y-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-[#E2E8F0] pb-3">
            <div>
              <h3 className="text-base font-display font-black uppercase text-[#0F172A]">
                Répertoire Interopérable CEMAC ({filteredParticipants.length} / {participants.length})
              </h3>
              <p className="text-[11px] text-[#64748B]">
                59 banques commerciales, 6 Trésors publics et opérateurs Mobile Money / EMF des 6 pays de la CEMAC.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-[#64748B] absolute left-2.5 top-2.5" />
                <input
                  type="text"
                  value={dirSearch}
                  onChange={e => setDirSearch(e.target.value)}
                  placeholder="Rechercher banque, MNO, code..."
                  className="pl-8 pr-3 py-1.5 bg-[#F8FAFC] border border-[#CBD5E1] text-xs focus:outline-none focus:border-[#2563EB]"
                />
              </div>
              <select
                value={dirCountry}
                onChange={e => setDirCountry(e.target.value)}
                className="px-2.5 py-1.5 bg-[#F8FAFC] border border-[#CBD5E1] text-xs"
              >
                <option value="ALL">Tous pays CEMAC (6)</option>
                <option value="CM">Cameroun (+237)</option>
                <option value="GA">Gabon (+241)</option>
                <option value="CG">Congo (+242)</option>
                <option value="TD">Tchad (+235)</option>
                <option value="CF">Centrafrique (+236)</option>
                <option value="GQ">Guinée Équatoriale (+240)</option>
              </select>
              <select
                value={dirType}
                onChange={e => setDirType(e.target.value)}
                className="px-2.5 py-1.5 bg-[#F8FAFC] border border-[#CBD5E1] text-xs"
              >
                <option value="ALL">Tous types</option>
                <option value="BANQUE">Banques (59)</option>
                <option value="TRESOR_PUBLIC">Trésors publics (6)</option>
                <option value="MOBILE_MONEY">Mobile Money</option>
                <option value="EMF_POSTE">EMF & Postes</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 max-h-[600px] overflow-y-auto">
            {filteredParticipants.map(p => (
              <div
                key={p.id}
                className="p-3.5 border border-[#E2E8F0] hover:border-[#2563EB] bg-[#F8FAFC] flex flex-col justify-between gap-2.5 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-bold px-1.5 py-0.5 bg-white border border-[#E2E8F0] text-[#0F172A]">
                      {p.country} (+{p.dialCode})
                    </span>
                    <span className="text-[10px] font-bold text-[#2563EB] tabular-nums">
                      MEMBRE {p.defaultMemberCode}
                    </span>
                  </div>
                  <div className="text-xs font-bold text-[#0F172A] mt-2">{p.name}</div>
                  <div className="text-[10px] text-[#64748B] mt-0.5">
                    {p.type} · Format : {p.accountFormat} {p.supportsBeacQr ? '· QR BEAC' : ''}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => routeToParticipant(p)}
                  className="w-full py-1.5 bg-white hover:bg-[#2563EB] hover:text-white border border-[#CBD5E1] hover:border-[#2563EB] text-[10px] font-bold uppercase flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
                >
                  <span>Router un paiement</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* SUB-VIEW 3: BEAC COMMUNITY QR CODE STUDIO */}
      {subView === 'beac_qr' && (
        <div className="space-y-5">
          {/* Distinction QR BEAC Internes Certi-Pay vs Externes CEMAC */}
          <section className="bg-white border border-[#E2E8F0] p-5 space-y-3">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 border-b border-[#E2E8F0] pb-2.5">
              <div>
                <h3 className="text-sm font-display font-black uppercase text-[#0F172A]">
                  QR BEAC Internes Certi-Pay (Règlement Immédiat) vs Réseau CEMAC Externe
                </h3>
                <p className="text-[11px] text-[#64748B]">
                  Même norme EMVCo Tag 26 (AID GIMAC A000000818 · Devise 950). Les QR ci-dessous sont hébergés sur votre code membre interne CP950 / 99001 et règlent instantanément sur Certi-Pay + Rafiki.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSubView('directory')}
                className="px-3 py-1.5 bg-[#F8FAFC] hover:bg-[#EFF6FF] border border-[#CBD5E1] text-[10px] font-bold uppercase text-[#0F172A] shrink-0 cursor-pointer"
              >
                Voir les 79 banques & MNO externes
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
              {internalQrPresets.map(preset => {
                const isSelected = qrMemberCode === preset.memberCode && qrMerchantId === preset.merchantId;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => {
                      setQrMemberCode(preset.memberCode);
                      setQrMerchantId(preset.merchantId);
                      setQrMerchantName(preset.name);
                      setQrCity(preset.city);
                      setQrCountry(preset.countryCode);
                      setQrMcc(preset.mcc);
                      setQrAmount(String(preset.defaultAmountXaf));
                      addToast('success', 'QR BEAC interne chargé', `${preset.name} (${preset.memberCode}/${preset.merchantId})`);
                    }}
                    className={`p-3 border text-left transition-colors cursor-pointer space-y-1 ${
                      isSelected
                        ? 'bg-[#ECFDF5] border-[#059669]'
                        : 'bg-[#F8FAFC] hover:bg-white border-[#E2E8F0] hover:border-[#2563EB]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1 text-[10px] font-bold uppercase">
                      <span className="text-[#047857]">Règlement Immédiat</span>
                      <span className="text-[#0F172A] tabular-nums">{preset.memberCode}</span>
                    </div>
                    <div className="text-xs font-bold text-[#0F172A] truncate">{preset.name}</div>
                    <div className="text-[10px] text-[#64748B] truncate">
                      ID {preset.merchantId} · {preset.city} ({preset.countryCode})
                    </div>
                  </button>
                );
              })}
            </div>
          </section>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <section className="lg:col-span-6 bg-white border border-[#E2E8F0] p-5 space-y-4">
              <div className="border-b border-[#E2E8F0] pb-3 flex items-start justify-between gap-2">
                <div>
                  <h3 className="text-base font-display font-black uppercase text-[#0F172A]">
                    Générateur QR Code Communautaire BEAC (EMVCo v1.1)
                  </h3>
                  <p className="text-[11px] text-[#64748B]">
                    Tag 26 AID GIMAC (A000000818), Tag 53 Devise XAF ("950") et checksum CRC-16/CCITT-FALSE Tag 63.
                  </p>
                </div>
                <span
                  className={`px-2 py-0.5 text-[10px] font-bold uppercase shrink-0 border ${
                    isBeacQrInternal
                      ? 'bg-[#ECFDF5] text-[#047857] border-[#A7F3D0]'
                      : 'bg-[#EFF6FF] text-[#1D4ED8] border-[#BFDBFE]'
                  }`}
                >
                  {isBeacQrInternal ? 'QR INTERNE (IMMÉDIAT)' : 'QR EXTERNE (COMPENSATION)'}
                </span>
              </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div>
                <label className="block text-[10px] font-bold uppercase mb-1">Code Membre GIMAC (Tag 26-01)</label>
                <input
                  type="text"
                  value={qrMemberCode}
                  onChange={e => setQrMemberCode(e.target.value)}
                  className="w-full px-3 py-2 border border-[#CBD5E1]"
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold uppercase mb-1">ID Marchand / Wallet (Tag 26-02)</label>
                <input
                  type="text"
                  value={qrMerchantId}
                  onChange={e => setQrMerchantId(e.target.value)}
                  className="w-full px-3 py-2 border border-[#CBD5E1]"
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold uppercase mb-1">Nom Marchand (Tag 59)</label>
                <input
                  type="text"
                  value={qrMerchantName}
                  onChange={e => setQrMerchantName(e.target.value)}
                  className="w-full px-3 py-2 border border-[#CBD5E1]"
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold uppercase mb-1">Ville (Tag 60)</label>
                <input
                  type="text"
                  value={qrCity}
                  onChange={e => setQrCity(e.target.value)}
                  className="w-full px-3 py-2 border border-[#CBD5E1]"
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold uppercase mb-1">Pays CEMAC (Tag 58)</label>
                <select
                  value={qrCountry}
                  onChange={e => setQrCountry(e.target.value as any)}
                  className="w-full px-3 py-2 border border-[#CBD5E1] bg-white"
                >
                  <option value="CM">Cameroun (CM)</option>
                  <option value="GA">Gabon (GA)</option>
                  <option value="CG">Congo (CG)</option>
                  <option value="TD">Tchad (TD)</option>
                  <option value="CF">Centrafrique (CF)</option>
                  <option value="GQ">Guinée Équatoriale (GQ)</option>
                </select>
              </div>
              <div>
                <label className="block text-[10px] font-bold uppercase mb-1">Montant XAF (Tag 54 - vide = statique)</label>
                <input
                  type="number"
                  value={qrAmount}
                  onChange={e => setQrAmount(e.target.value)}
                  className="w-full px-3 py-2 border border-[#CBD5E1] tabular-nums"
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold uppercase mb-1">MCC Marchand (Tag 52)</label>
                <input
                  type="text"
                  value={qrMcc}
                  onChange={e => setQrMcc(e.target.value)}
                  className="w-full px-3 py-2 border border-[#CBD5E1]"
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold uppercase mb-1">Référence Facture (Tag 62-05)</label>
                <input
                  type="text"
                  value={qrReference}
                  onChange={e => setQrReference(e.target.value)}
                  className="w-full px-3 py-2 border border-[#CBD5E1]"
                />
              </div>
            </div>

            <div className="p-4 bg-[#F8FAFC] border border-[#E2E8F0] flex flex-col sm:flex-row items-center gap-4">
              {qrDataUrl && (
                <img
                  src={qrDataUrl}
                  alt="QR Code Communautaire BEAC EMVCo"
                  className="w-40 h-40 bg-white p-2 border-2 border-[#2563EB] shrink-0"
                />
              )}
              <div className="min-w-0 flex-1 space-y-2">
                <div className="text-[10px] font-bold uppercase text-[#2563EB]">
                  Chaîne TLV EMVCo / BEAC générée :
                </div>
                <div className="p-2 bg-white border border-[#CBD5E1] text-[10px] break-all">
                  {beacQrString}
                </div>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => copyString(beacQrString, 'Chaîne QR BEAC')}
                    className="px-3 py-1.5 bg-white border border-[#CBD5E1] text-[10px] font-bold uppercase flex items-center gap-1 cursor-pointer"
                  >
                    <Copy className="w-3 h-3 text-[#2563EB]" />
                    <span>Copier TLV</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => applyBeacQrToIntent(parseBeacEmvQr(beacQrString))}
                    className="px-3 py-1.5 bg-[#2563EB] text-white text-[10px] font-bold uppercase cursor-pointer"
                  >
                    Payer ce QR (merchant_purchase)
                  </button>
                </div>
              </div>
            </div>
          </section>

          <section className="lg:col-span-6 bg-white border border-[#E2E8F0] p-5 space-y-4">
            <div className="border-b border-[#E2E8F0] pb-3">
              <h3 className="text-base font-display font-black uppercase text-[#0F172A]">
                Décodeur & Vérificateur CRC-16 QR BEAC
              </h3>
              <p className="text-[11px] text-[#64748B]">
                Collez une chaîne QR EMVCo CEMAC (GIMACPAY) pour extraire le code membre, l’ID marchand et lancer l’achat.
              </p>
            </div>

            <textarea
              rows={4}
              value={qrDecodeInput}
              onChange={e => setQrDecodeInput(e.target.value)}
              placeholder="Collez une chaîne QR BEAC ici (laisser vide pour tester le QR généré à gauche)..."
              className="w-full p-3 bg-[#F8FAFC] border border-[#CBD5E1] text-xs focus:outline-none focus:border-[#2563EB]"
            />

            <button
              type="button"
              onClick={handleDecodeQr}
              className="px-4 py-2 bg-[#0F172A] hover:bg-[#1E293B] text-white text-xs font-bold uppercase flex items-center gap-2 cursor-pointer"
            >
              <ScanLine className="w-3.5 h-3.5" />
              <span>Analyser le QR Code BEAC</span>
            </button>

            {decodedQr && (
              <div className="p-4 border border-[#E2E8F0] bg-[#F8FAFC] space-y-2 text-xs">
                <div className="flex items-center justify-between font-bold">
                  <span>Checksum CRC-16/CCITT-FALSE :</span>
                  <span className={decodedQr.validCrc ? 'text-[#059669]' : 'text-[#DC2626]'}>
                    {decodedQr.validCrc ? `VALIDE (${decodedQr.actualCrc})` : `INVALIDE (reçu ${decodedQr.actualCrc}, attendu ${decodedQr.expectedCrc})`}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-2 text-[11px] pt-2 border-t border-[#E2E8F0]">
                  <div>AID GIMAC : <strong>{decodedQr.gimacAid || '-'}</strong></div>
                  <div>Code Membre : <strong>{decodedQr.memberCode || '-'}</strong></div>
                  <div>Marchand ID : <strong>{decodedQr.merchantId || '-'}</strong></div>
                  <div>Devise (ISO) : <strong>{decodedQr.currency || '-'}</strong></div>
                  <div>Montant : <strong>{decodedQr.amountXaf ? `${decodedQr.amountXaf.toLocaleString()} XAF` : 'Statique'}</strong></div>
                  <div>Pays / Ville : <strong>{decodedQr.countryCode} · {decodedQr.city}</strong></div>
                  <div className="col-span-2">Marchand : <strong>{decodedQr.merchantName || '-'}</strong></div>
                </div>
                <button
                  type="button"
                  onClick={() => applyBeacQrToIntent(decodedQr)}
                  className="mt-2 px-3 py-1.5 bg-[#2563EB] text-white text-[10px] font-bold uppercase cursor-pointer"
                >
                  Pré-remplir merchant_purchase
                </button>
              </div>
            )}
          </section>
        </div>
        </div>
      )}

      {/* SUB-VIEW 4: INQUIRY, UPDATE & 6 SPEC ANOMALIES */}
      {subView === 'reconcile' && (
        <div className="space-y-5">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {/* /payment/inquiry */}
            <section className="bg-white border border-[#E2E8F0] p-5 space-y-3">
              <div className="border-b border-[#E2E8F0] pb-2.5">
                <h3 className="text-sm font-display font-black uppercase text-[#0F172A]">
                  1. Réconciliation Anti-Double Débit (POST /payment/inquiry)
                </h3>
                <p className="text-[11px] text-[#64748B]">
                  Interroge GIMACPAY pour lever un état UNKNOWN / PENDING et régulariser automatiquement votre solde Certi-Pay.
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                <div>
                  <label className="block text-[10px] font-bold uppercase mb-1">issuertrxref (string)</label>
                  <input
                    type="text"
                    value={inquiryRef}
                    onChange={e => setInquiryRef(e.target.value)}
                    placeholder="Ex: 6324197523482480"
                    className="w-full px-3 py-2 border border-[#CBD5E1]"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase mb-1">acquirertrxref (optionnel)</label>
                  <input
                    type="text"
                    value={inquiryAcquirerRef}
                    onChange={e => setInquiryAcquirerRef(e.target.value)}
                    placeholder="Réf acquéreur"
                    className="w-full px-3 py-2 border border-[#CBD5E1]"
                  />
                </div>
              </div>
              <button
                type="button"
                onClick={() => handleRunInquiry()}
                disabled={inquiryLoading}
                className="px-4 py-2 bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-bold uppercase flex items-center gap-2 cursor-pointer"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${inquiryLoading ? 'animate-spin' : ''}`} />
                <span>Interroger /payment/inquiry</span>
              </button>
            </section>

            {/* /payment/update */}
            <section className="bg-white border border-[#E2E8F0] p-5 space-y-3">
              <div className="border-b border-[#E2E8F0] pb-2.5">
                <h3 className="text-sm font-display font-black uppercase text-[#0F172A]">
                  2. Mise à jour d’État (POST /payment/update)
                </h3>
                <p className="text-[11px] text-[#64748B]">
                  Accepter ou rejeter un request_to_pay entrant ou valider un acquirertrxref / vouchercode.
                </p>
              </div>
              <form onSubmit={handleRunUpdate} className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                <div>
                  <label className="block text-[10px] font-bold uppercase mb-1">Intent</label>
                  <select
                    value={updateIntent}
                    onChange={e => setUpdateIntent(e.target.value)}
                    className="w-full px-3 py-2 border border-[#CBD5E1] bg-white"
                  >
                    {intents.map(i => (
                      <option key={i.intent} value={i.intent}>
                        {i.intent}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase mb-1">Nouvel état cible</label>
                  <select
                    value={updateState}
                    onChange={e => setUpdateState(e.target.value as any)}
                    className="w-full px-3 py-2 border border-[#CBD5E1] bg-white"
                  >
                    <option value="ACCEPTED">ACCEPTED</option>
                    <option value="REJECTED">REJECTED</option>
                    <option value="CANCELLED">CANCELLED</option>
                    <option value="REVERSED">REVERSED</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase mb-1">acquirertrxref</label>
                  <input
                    type="text"
                    value={updateAcquirerRef}
                    onChange={e => setUpdateAcquirerRef(e.target.value)}
                    className="w-full px-3 py-2 border border-[#CBD5E1]"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase mb-1">vouchercode</label>
                  <input
                    type="text"
                    value={updateVoucherCode}
                    onChange={e => setUpdateVoucherCode(e.target.value)}
                    className="w-full px-3 py-2 border border-[#CBD5E1]"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-[10px] font-bold uppercase mb-1">Motif si REJECTED (optionnel)</label>
                  <input
                    type="text"
                    value={updateRejectMsg}
                    onChange={e => setUpdateRejectMsg(e.target.value)}
                    className="w-full px-3 py-2 border border-[#CBD5E1]"
                  />
                </div>
                <div className="sm:col-span-2">
                  <button
                    type="submit"
                    disabled={updatingPayment}
                    className="px-4 py-2 bg-[#0F172A] hover:bg-[#1E293B] text-white text-xs font-bold uppercase flex items-center gap-2 cursor-pointer"
                  >
                    <SlidersHorizontal className="w-3.5 h-3.5" />
                    <span>{updatingPayment ? 'Mise à jour...' : 'Envoyer /payment/update'}</span>
                  </button>
                </div>
              </form>
            </section>
          </div>

          {inquiryResult && (
            <div className="bg-white border border-[#E2E8F0] p-4">
              <div className="text-[10px] font-bold uppercase text-[#0F172A] mb-2">
                Réponse serveur GIMACPAY :
              </div>
              <pre className="p-3 bg-[#0F172A] text-slate-100 text-[10px] overflow-x-auto">
                {JSON.stringify(inquiryResult, null, 2)}
              </pre>
            </div>
          )}

          {/* GIMAC Transactions Ledger */}
          <section className="bg-white border border-[#E2E8F0] p-5 space-y-3">
            <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-2.5">
              <h3 className="text-sm font-display font-black uppercase text-[#0F172A]">
                Journal des opérations GIMACPAY synchronisées ({gimacTransactions.length})
              </h3>
              <button
                type="button"
                onClick={loadGimacTransactions}
                disabled={loadingTx}
                className="px-2.5 py-1 bg-[#F8FAFC] border border-[#CBD5E1] text-[10px] font-bold uppercase cursor-pointer"
              >
                Actualiser
              </button>
            </div>
            {gimacTransactions.length === 0 ? (
              <p className="text-xs text-[#64748B]">
                Aucune transaction GIMACPAY enregistrée pour votre session pour le moment.
              </p>
            ) : (
              <div className="divide-y divide-[#E2E8F0] border border-[#E2E8F0]">
                {gimacTransactions.map(tx => {
                  const gimacState = tx.metadata?.gimac_state || tx.status;
                  const scopeLabel =
                    tx.metadata?.settlement_scope === 'INTERNAL_CERTIPAY_INSTANT'
                      ? 'Circuit Interne (Immédiat)'
                      : 'Compensation CEMAC Externe';
                  return (
                    <div key={tx.id} className="p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                      <div>
                        <div className="font-bold text-[#0F172A] tabular-nums">
                          {tx.metadata?.gimac_intent || tx.type} · {tx.source_amount.toLocaleString()} XAF
                        </div>
                        <div className="text-[10px] text-[#64748B]">
                          Réf : <code className="text-[#0F172A]">{tx.metadata?.issuertrxref || tx.id}</code> ·{' '}
                          {scopeLabel} · État GIMAC : <strong>{gimacState}</strong>
                        </div>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        <button
                          type="button"
                          onClick={() => handleRunInquiry(tx.metadata?.issuertrxref)}
                          className="px-2.5 py-1 bg-[#EFF6FF] border border-[#BFDBFE] text-[#2563EB] text-[10px] font-bold uppercase cursor-pointer"
                        >
                          /payment/inquiry
                        </button>
                        {tx.status === 'PENDING' && (
                          <button
                            type="button"
                            onClick={() => {
                              setInquiryRef(String(tx.metadata?.issuertrxref || ''));
                              setUpdateIntent(String(tx.metadata?.gimac_intent || 'mobile_transfer'));
                              setUpdateAcquirerRef(String(tx.metadata?.acquirertrxref || ''));
                              addToast('info', 'Formulaire /update pré-rempli', `Réf ${tx.metadata?.issuertrxref}`);
                            }}
                            className="px-2.5 py-1 bg-[#F8FAFC] border border-[#CBD5E1] text-[#0F172A] text-[10px] font-bold uppercase cursor-pointer"
                          >
                            Pré-remplir /update
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </section>

          {/* 6 OpenAPI 1.10 Spec Findings */}
          <section className="bg-white border border-[#E2E8F0] p-5 space-y-3">
            <div className="border-b border-[#E2E8F0] pb-2.5">
              <h3 className="text-sm font-display font-black uppercase text-[#0F172A]">
                6 Anomalies & Règles Critiques GIMACPAY OpenAPI v1.10 intégrées
              </h3>
              <p className="text-[11px] text-[#64748B]">
                Issue de l’audit docs/2026-10-gimacpay-specification-findings.fr.md — appliquées nativement dans votre backend.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {specFindings.map(item => (
                <div key={item.id} className="p-3.5 bg-[#F8FAFC] border border-[#E2E8F0] space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-bold text-[#0F172A]">
                      #{item.id} {item.titleFr}
                    </span>
                    <span
                      className={`text-[9px] font-bold px-1.5 py-0.5 uppercase ${
                        item.severity === 'CRITIQUE'
                          ? 'bg-[#FEF2F2] text-[#B91C1C]'
                          : item.severity === 'IMPORTANT'
                          ? 'bg-[#FFFBEB] text-[#B45309]'
                          : 'bg-[#EFF6FF] text-[#1D4ED8]'
                      }`}
                    >
                      {item.severity}
                    </span>
                  </div>
                  <p className="text-[11px] text-[#475569] leading-relaxed">{item.ruleFr}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}
    </div>
  );
};
