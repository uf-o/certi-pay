import React from 'react';
import { useApp } from '../../context/AppContext.js';
import { OfficialCertificationBadge } from '../OfficialCertificationBadge.js';
import {
  X,
  CheckCircle2,
  Download,
  Copy,
  ShieldCheck,
  Printer,
  ExternalLink,
  ArrowRight,
  FileText,
  Lock,
  Building2,
  UserCheck
} from 'lucide-react';

export const ReceiptModal: React.FC = () => {
  const { selectedReceipt, setSelectedReceipt, addToast, language } = useApp();
  const isFr = language === 'fr';

  if (!selectedReceipt) return null;

  const handleCopyHash = () => {
    navigator.clipboard.writeText(selectedReceipt.receipt_hash);
    addToast('success', isFr ? 'Hachage Copié' : 'Hash Copied', isFr ? 'Hachage d\'intégrité SHA-256 copié dans le presse-papiers.' : 'SHA-256 integrity hash copied to clipboard.');
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 font-mono overflow-y-auto">
      <div className="bg-white border border-[#CBD5E1] shadow-2xl max-w-2xl w-full overflow-hidden my-8 animate-in fade-in zoom-in-95 duration-150">
        {/* Receipt Header */}
        <div className="bg-[#0F172A] text-white p-6 relative border-b border-[#1E293B]">
          <button
            onClick={() => setSelectedReceipt(null)}
            className="absolute top-4 right-4 text-white/70 hover:text-white p-1 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center space-x-2 text-xs text-[#60A5FA] uppercase tracking-widest mb-1.5 font-black">
            <OfficialCertificationBadge size="xs" />
            <span>{isFr ? "Reçu & Facture Officielle Certified-Pay" : "Official Certified-Pay Receipt & Invoice"}</span>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
            <div>
              <h3 className="text-2xl font-display font-black text-white uppercase tracking-tight">
                {isFr ? "Règlement Compensé & Scellé" : "Settled & Cryptographically Sealed"}
              </h3>
              <p className="text-xs text-slate-300 mt-0.5 uppercase">
                {isFr ? "REÇU N°" : "RECEIPT #"} <span className="text-white font-bold">{selectedReceipt.receipt_id}</span>
                {selectedReceipt.invoice_number && (
                  <span className="ml-3 text-purple-400 font-bold">
                    • {isFr ? "FACTURE N°" : "INVOICE #"} {selectedReceipt.invoice_number}
                  </span>
                )}
              </p>
            </div>
            <span className="inline-flex items-center px-2.5 py-1 bg-purple-500/20 text-purple-300 border border-purple-500/40 text-[10px] font-black uppercase">
              <CheckCircle2 className="w-3 h-3 mr-1 text-purple-400" />
              {isFr ? "ACID COMPLÉTÉ" : "ACID COMPLETED"}
            </span>
          </div>
        </div>

        {/* Receipt Body */}
        <div className="p-6 space-y-5 text-xs max-h-[75vh] overflow-y-auto">
          {/* Amount & Settlement Banner */}
          <div className="bg-[#F8FAFC] p-5 border border-[#2563EB]/40 text-center">
            <span className="text-[10px] text-[#64748B] uppercase block font-black">{isFr ? "Montant Net Débloqué & Versé" : "Net Settled Amount"}</span>
            <div className="text-3xl font-display font-black text-[#2563EB] mt-1">
              {selectedReceipt.destination_amount_str}
            </div>
            <div className="mt-2 flex flex-wrap items-center justify-center gap-2">
              <span className="text-[9px] bg-[#2563EB]/10 text-[#2563EB] border border-[#2563EB]/30 font-black px-2.5 py-0.5 uppercase">
                {isFr ? "0.00% Frais (Garanti Sans Frais)" : "0.00% Fees (Guaranteed 0% Fee)"}
              </span>
              <span className="text-[9px] bg-purple-50 text-purple-700 border border-purple-300 font-black px-2.5 py-0.5 uppercase">
                {isFr ? "Débit Centralisé Garanti" : "Guaranteed Centralized Debit"}
              </span>
            </div>
          </div>

          {/* Key transaction metadata */}
          <div className="space-y-2.5 border-t border-b border-[#E2E8F0] py-4 text-[#334155]">
            <div className="flex items-center justify-between">
              <span className="text-[#64748B] uppercase">{isFr ? "Type d'Opération :" : "Operation Type:"}</span>
              <span className="font-black text-[#0F172A] uppercase">{selectedReceipt.type}</span>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-[#64748B] uppercase">{isFr ? "Date d'Émission (UTC) :" : "Issue Date (UTC):"}</span>
              <span className="font-semibold text-[#0F172A]">
                {selectedReceipt.issued_at ? new Date(selectedReceipt.issued_at).toUTCString() : new Date().toUTCString()}
              </span>
            </div>

            <div className="p-2.5 bg-[#F1F5F9] border border-[#E2E8F0] space-y-1">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                <span className="text-[#64748B] uppercase font-bold">{isFr ? "Compte Débiteur / Émetteur :" : "Debtor / Issuer Account:"}</span>
                <span className="font-black text-[#0F172A] break-words">{selectedReceipt.sender_label}</span>
              </div>
              <div className="flex flex-wrap items-center justify-between text-[11px] text-[#475569] gap-1">
                <span>{isFr ? "Code Émetteur :" : "Issuer Code:"} <span className="font-bold text-[#0F172A]">{selectedReceipt.sender_code}</span></span>
                {selectedReceipt.sender_email && (
                  <span className="break-all">Email: <span className="font-bold text-[#2563EB]">{selectedReceipt.sender_email}</span></span>
                )}
              </div>
            </div>

            <div className="p-2.5 bg-[#F8FAFC] border border-[#E2E8F0] space-y-1">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                <span className="text-[#64748B] uppercase font-bold">{isFr ? "Compte Bénéficiaire / Crédité :" : "Beneficiary / Credited Account:"}</span>
                <span className="font-black text-[#0F172A] break-words">{selectedReceipt.recipient_label}</span>
              </div>
              <div className="flex flex-wrap items-center justify-between text-[11px] text-[#475569] gap-1">
                <span>{isFr ? "Code Bénéficiaire :" : "Beneficiary Code:"} <span className="font-bold text-[#0F172A]">{selectedReceipt.recipient_code}</span></span>
                {selectedReceipt.recipient_email && (
                  <span className="break-all">Email: <span className="font-bold text-[#2563EB]">{selectedReceipt.recipient_email}</span></span>
                )}
              </div>
            </div>

            {selectedReceipt.company_name && (
              <div className="flex items-center justify-between">
                <span className="text-[#64748B] uppercase">{isFr ? "Entreprise Associée :" : "Associated Enterprise:"}</span>
                <span className="font-bold text-[#0F172A]">{selectedReceipt.company_name}</span>
              </div>
            )}

            {selectedReceipt.memo && (
              <div className="flex items-center justify-between">
                <span className="text-[#64748B] uppercase">{isFr ? "Objet / Motif :" : "Note / Memo:"}</span>
                <span className="font-bold text-[#2563EB]">{selectedReceipt.memo}</span>
              </div>
            )}
          </div>

          {/* Intellectual Property Transfer Clause */}
          {selectedReceipt.ip_transfer_clause && (
            <div className="p-4 bg-[#EFF6FF] border border-[#BFDBFE] rounded-none space-y-2">
              <div className="flex items-center space-x-2 text-[#1E40AF] font-bold text-[11px] uppercase tracking-wide">
                <Lock className="w-4 h-4 text-[#2563EB]" />
                <span>{isFr ? "Cession de Propriété Intellectuelle & Droits d'Exploitation" : "Intellectual Property Transfer & Exploitation Rights"}</span>
              </div>
              <p className="text-[10px] text-[#0F172A] leading-relaxed">
                {selectedReceipt.ip_transfer_clause}
              </p>
              <div className="pt-1 text-[9px] text-[#2563EB] font-bold uppercase flex items-center justify-between">
                <span>{isFr ? "Cessionnaire Unique : Certified (CR-9901)" : "Sole Transferee: Certified (CR-9901)"}</span>
                <span className="text-[#1D4ED8]">{isFr ? "✓ Enregistrement Légal Validé" : "✓ Legal Registration Validated"}</span>
              </div>
            </div>
          )}

          {/* Cryptographic SHA-256 Hash */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-[10px] uppercase font-black text-[#64748B]">
                {isFr ? "Hachage d'Audit Immuable SHA-256" : "SHA-256 Immutable Audit Hash"}
              </span>
              <button
                onClick={handleCopyHash}
                className="flex items-center space-x-1 text-[10px] text-[#2563EB] hover:underline cursor-pointer uppercase font-black"
              >
                <Copy className="w-3 h-3" />
                <span>{isFr ? "Copier Hachage" : "Copy Hash"}</span>
              </button>
            </div>
            <div className="p-3 bg-[#F8FAFC] border border-[#CBD5E1] text-[10px] break-all text-[#334155] leading-tight">
              {selectedReceipt.receipt_hash}
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center justify-end space-x-3 pt-2">
            <button
              onClick={handlePrint}
              className="px-4 py-2.5 border border-[#CBD5E1] hover:border-[#0F172A] text-[#0F172A] font-bold flex items-center space-x-1.5 cursor-pointer uppercase text-xs"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>{isFr ? "Imprimer Facture / Reçu" : "Print Invoice / Receipt"}</span>
            </button>

            <button
              onClick={() => setSelectedReceipt(null)}
              className="px-5 py-2.5 bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-black uppercase text-xs cursor-pointer"
            >
              {isFr ? "Fermer" : "Close"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
