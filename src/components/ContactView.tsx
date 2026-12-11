import { FormEvent, useEffect, useState } from 'react';
import {
  AlertCircle,
  Check,
  Copy,
  Mail,
  MapPin,
  Phone,
  Printer,
  Send,
  Receipt,
  MessageSquare,
} from 'lucide-react';
import { COMPANY_INFO, OFFICES, ProjectItem } from '../data/ekdsData';
import { TransactionReceiptCard } from './TransactionReceiptCard';

interface ContactViewProps {
  preselectedProject?: ProjectItem | null;
  onClearPreselectedProject?: () => void;
}

interface FormState {
  fullName: string;
  organization: string;
  email: string;
  phone: string;
  office: string;
  sector: string;
  subject: string;
  message: string;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  subject?: string;
  message?: string;
}

interface WavePaymentState {
  serviceType: string;
  buyerName: string;
  buyerPhone: string;
  dossierRef: string;
  amount: string;
}

interface WavePaymentErrors {
  buyerName?: string;
  buyerPhone?: string;
  amount?: string;
}

const WAVE_SERVICES = [
  { label: 'Frais de dossier Appel d’Offres (DAO)', defaultAmount: '25000' },
  { label: 'Étude technique & devis BTP', defaultAmount: '10000' },
  { label: 'Raccordement & prestations AEP / Électricité', defaultAmount: '50000' },
  { label: 'Acompte sur marché de travaux', defaultAmount: '150000' },
];

export function ContactView({
  preselectedProject,
  onClearPreselectedProject,
}: ContactViewProps) {
  const [activeTab, setActiveTab] = useState<'contact' | 'wave-receipt'>('contact');

  const [form, setForm] = useState<FormState>({
    fullName: '',
    organization: '',
    email: '',
    phone: '',
    office: 'Direction Générale — ABIDJAN — COCODY',
    sector: 'Bâtiment',
    subject: '',
    message: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedData, setSubmittedData] = useState<{
    ref: string;
    timestamp: string;
    snapshot: FormState;
  } | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  // Wave Receipt State
  const [waveForm, setWaveForm] = useState<WavePaymentState>({
    serviceType: WAVE_SERVICES[1].label,
    buyerName: '',
    buyerPhone: '',
    dossierRef: '4310333409010',
    amount: '10000',
  });
  const [waveErrors, setWaveErrors] = useState<WavePaymentErrors>({});
  const [generatedReceipt, setGeneratedReceipt] = useState<{
    txId: string;
    txRef: string;
    rechargeCode: string;
    timestamp: string;
    data: WavePaymentState;
  } | null>(null);

  useEffect(() => {
    if (preselectedProject) {
      const sectorMap: Record<string, string> = {
        batiment: 'Bâtiment',
        tp: 'Travaux Publics (TP)',
        electricite: 'Électricité',
        aep: 'Adduction Eau Potable (AEP)',
      };
      setActiveTab('contact');
      setForm((prev) => ({
        ...prev,
        sector: sectorMap[preselectedProject.category] || 'Bâtiment',
        subject: `Demande d’information — Projet similaire à ${preselectedProject.title} (${preselectedProject.location})`,
        message: `Bonjour,\n\nNous souhaitons échanger avec vos équipes techniques concernant un projet dans le domaine ${preselectedProject.categoryLabel}, en référence à votre réalisation « ${preselectedProject.title} » à ${preselectedProject.location}.\n\nMerci de nous recontacter.`,
      }));
      setSubmittedData(null);
    }
  }, [preselectedProject]);

  const handleCopy = async (text: string, key: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      // Clipboard fallback ignored silently
    }
  };

  const formatTimestamp = () => {
    const now = new Date();
    return now.toLocaleDateString('fr-FR', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    }) +
      ' ' +
      now.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
  };

  const formatCFA = (val: number) =>
    `${new Intl.NumberFormat('fr-FR', {
      minimumFractionDigits: val % 1 === 0 ? 0 : 2,
      maximumFractionDigits: 2,
    }).format(val)}F`;

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      next.fullName = 'Veuillez renseigner votre nom complet.';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!form.email.trim() || !emailRegex.test(form.email.trim())) {
      next.email = 'Veuillez saisir une adresse courriel valide.';
    }
    const digits = form.phone.replace(/[^\d+]/g, '');
    if (!digits || digits.length < 8) {
      next.phone = 'Veuillez saisir un numéro de téléphone valide (min. 8 chiffres).';
    }
    if (!form.subject.trim() || form.subject.trim().length < 4) {
      next.subject = 'Veuillez préciser l’objet de votre demande.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      next.message = 'Veuillez décrire votre besoin (minimum 10 caractères).';
    }
    return next;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const randomCode = Math.floor(1000 + Math.random() * 9000);
    const ref = `EKDS-${new Date().getFullYear()}-${randomCode}`;
    setSubmittedData({
      ref,
      timestamp: formatTimestamp(),
      snapshot: { ...form },
    });
    if (onClearPreselectedProject) {
      onClearPreselectedProject();
    }
  };

  const handleReset = () => {
    setSubmittedData(null);
    setErrors({});
    setForm({
      fullName: '',
      organization: '',
      email: '',
      phone: '',
      office: 'Direction Générale — ABIDJAN — COCODY',
      sector: 'Bâtiment',
      subject: '',
      message: '',
    });
  };

  const handleWaveSubmit = (e: FormEvent) => {
    e.preventDefault();
    const errs: WavePaymentErrors = {};
    if (!waveForm.buyerName.trim() || waveForm.buyerName.trim().length < 2) {
      errs.buyerName = 'Veuillez saisir le nom du payeur.';
    }
    const digits = waveForm.buyerPhone.replace(/[^\d]/g, '');
    if (!digits || digits.length < 8) {
      errs.buyerPhone = 'Veuillez saisir un numéro Wave valide.';
    }
    const numAmount = Number(waveForm.amount.replace(/[^\d]/g, ''));
    if (!numAmount || numAmount < 500) {
      errs.amount = 'Montant minimum de 500 F CFA requis.';
    }
    setWaveErrors(errs);
    if (Object.keys(errs).length > 0) return;

    const codeParts = Array.from({ length: 5 }, () =>
      Math.floor(1000 + Math.random() * 9000)
    );
    const txSuffix = Math.random().toString(36).substring(2, 10).toUpperCase();
    const refHex = Math.random().toString(16).substring(2, 18);

    setGeneratedReceipt({
      txId: `T_EKDS${txSuffix}`,
      txRef: refHex,
      rechargeCode: `${codeParts.slice(0, 4).join(' ')} ${codeParts[4]}`,
      timestamp: formatTimestamp(),
      data: { ...waveForm },
    });
  };

  const mailtoHref = `mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent(
    form.subject || 'Contact EKDS Nouvelle'
  )}&body=${encodeURIComponent(
    `Nom : ${form.fullName}\nOrganisation : ${form.organization || '-'}\nTéléphone : ${form.phone}\nBureau souhaité : ${form.office}\nPôle : ${form.sector}\n\n${form.message}`
  )}`;

  const activeReceiptAmount = Number(
    (generatedReceipt?.data.amount || waveForm.amount).replace(/[^\d]/g, '') || 10000
  );
  const receiptTva = Math.round(activeReceiptAmount * 0.18 * 100) / 100;
  const receiptHt = Math.round((activeReceiptAmount - receiptTva) * 100) / 100;

  return (
    <div className="bg-slate-50">
      {/* Header Banner */}
      <section className="bg-slate-950 text-white border-b border-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
          <p className="text-xs font-semibold text-amber-400 tracking-wide">
            Contacts & Implantations · Côte d’Ivoire
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-white mt-2 text-balance">
            Contactez-Nous !
          </h1>
          <p className="text-sm sm:text-base text-slate-300 mt-3 max-w-2xl leading-relaxed">
            Retrouvez l’ensemble de nos coordonnées à Korhogo et Abidjan, adressez votre demande d’étude ou éditez un reçu de règlement Wave pour vos frais de dossier.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-14">
        {/* 3 Official Offices */}
        <section aria-label="Nos implantations">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div>
              <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900">
                Siège social et Bureaux d’Abidjan
              </h2>
              <p className="text-sm text-slate-600 mt-0.5">
                Sélectionnez un bureau pour pré-remplir le destinataire de votre message.
              </p>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <Mail className="w-4 h-4 text-amber-700 shrink-0" aria-hidden="true" />
              <span className="text-slate-600">Email :</span>
              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="font-mono font-medium text-slate-900 hover:text-amber-700 underline underline-offset-4"
              >
                {COMPANY_INFO.email}
              </a>
              <button
                type="button"
                onClick={() => handleCopy(COMPANY_INFO.email, 'email')}
                aria-label="Copier l'adresse courriel"
                className="p-1.5 rounded hover:bg-slate-200 text-slate-600 transition-colors"
              >
                {copiedKey === 'email' ? (
                  <Check className="w-3.5 h-3.5 text-emerald-700" />
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {OFFICES.map((office) => {
              const officeLabel = `${office.role} — ${office.city}`;
              const isSelected = form.office === officeLabel;
              return (
                <article
                  key={office.id}
                  className={`bg-white rounded-lg border p-6 flex flex-col justify-between transition-colors ${
                    isSelected ? 'border-amber-600' : 'border-slate-200'
                  }`}
                >
                  <div>
                    <p className="text-xs font-semibold text-amber-700 tracking-wide">
                      {office.role}
                    </p>
                    <h3 className="font-display text-xl font-bold text-slate-900 mt-1">
                      {office.city}
                    </h3>

                    <div className="mt-4 space-y-2 text-sm text-slate-600">
                      <div className="flex items-start gap-2.5">
                        <MapPin
                          className="w-4 h-4 text-slate-400 mt-0.5 shrink-0"
                          aria-hidden="true"
                        />
                        <div className="space-y-0.5">
                          {office.addressLines.map((line) => (
                            <p key={line}>{line}</p>
                          ))}
                        </div>
                      </div>

                      <div className="flex items-center justify-between gap-2 pt-2">
                        <div className="flex items-center gap-2.5">
                          <Phone
                            className="w-4 h-4 text-slate-400 shrink-0"
                            aria-hidden="true"
                          />
                          <a
                            href={`tel:${office.phone.replace(/[^\d+]/g, '')}`}
                            className="font-mono text-sm font-medium text-slate-900 hover:text-amber-700 tabular-nums"
                          >
                            {office.phone}
                          </a>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleCopy(office.phone, `${office.id}-phone`)}
                          aria-label={`Copier le téléphone de ${office.city}`}
                          className="p-1.5 rounded hover:bg-slate-100 text-slate-500 transition-colors"
                        >
                          {copiedKey === `${office.id}-phone` ? (
                            <Check className="w-3.5 h-3.5 text-emerald-700" />
                          ) : (
                            <Copy className="w-3.5 h-3.5" />
                          )}
                        </button>
                      </div>

                      {office.fax && (
                        <div className="flex items-center gap-2.5">
                          <Printer
                            className="w-4 h-4 text-slate-400 shrink-0"
                            aria-hidden="true"
                          />
                          <span className="font-mono text-sm text-slate-600 tabular-nums">
                            Fax : {office.fax}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between gap-2">
                    <span className="text-xs text-slate-500">{office.hours}</span>
                    <button
                      type="button"
                      onClick={() => {
                        setActiveTab('contact');
                        setForm((prev) => ({
                          ...prev,
                          office: officeLabel,
                        }));
                      }}
                      className={`text-xs font-semibold px-3 py-1.5 rounded transition-colors whitespace-nowrap shrink-0 ${
                        isSelected
                          ? 'bg-amber-600 text-white'
                          : 'bg-slate-100 text-slate-800 hover:bg-slate-200'
                      }`}
                    >
                      {isSelected ? 'Sélectionné' : 'Écrire à ce bureau'}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Interactive Workspace Switcher: Demande de Devis vs Règlement & Reçu Wave */}
        <section className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-4">
            <div>
              <p className="text-xs font-semibold text-amber-700 tracking-wide">
                Guichet en ligne
              </p>
              <h2 className="font-display text-2xl font-bold text-slate-900 mt-1">
                {activeTab === 'contact'
                  ? 'Formulaire de Contact & Demande de Devis'
                  : 'Règlement Frais de Dossier & Reçu Wave'}
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Mode de contact ou règlement"
              className="inline-flex items-center p-1 bg-slate-200/70 rounded-lg self-start shrink-0"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'contact'}
                onClick={() => setActiveTab('contact')}
                className={`inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  activeTab === 'contact'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <MessageSquare className="w-4 h-4" aria-hidden="true" />
                Demande de devis
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'wave-receipt'}
                onClick={() => setActiveTab('wave-receipt')}
                className={`inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  activeTab === 'wave-receipt'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Receipt className="w-4 h-4" aria-hidden="true" />
                Reçu & Paiement Wave
              </button>
            </div>
          </div>

          {activeTab === 'contact' ? (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-5 space-y-6">
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  Vous préparez un dossier d’appel d’offres, un projet de construction, de voirie, d’électrification ou d’adduction d’eau potable ? Précisez votre besoin et le bureau de votre choix.
                </p>

                <div className="bg-white border border-slate-200 rounded-lg p-6 space-y-4">
                  <h3 className="font-display text-base font-bold text-slate-900">
                    Coordonnées officielles centralisées
                  </h3>
                  <dl className="space-y-3 text-sm divide-y divide-slate-100">
                    <div className="pt-1 flex justify-between gap-4">
                      <dt className="text-slate-500">Courriel officiel</dt>
                      <dd className="font-mono text-slate-900">{COMPANY_INFO.email}</dd>
                    </div>
                    <div className="pt-3 flex justify-between gap-4">
                      <dt className="text-slate-500">Siège Korhogo</dt>
                      <dd className="font-mono text-slate-900 tabular-nums">
                        (225) 36 86 05 89
                      </dd>
                    </div>
                    <div className="pt-3 flex justify-between gap-4">
                      <dt className="text-slate-500">Direction Cocody</dt>
                      <dd className="font-mono text-slate-900 tabular-nums">
                        (225) 22 01 72 00
                      </dd>
                    </div>
                    <div className="pt-3 flex justify-between gap-4">
                      <dt className="text-slate-500">Treichville</dt>
                      <dd className="font-mono text-slate-900 tabular-nums">
                        (225) 21 24 10 40
                      </dd>
                    </div>
                  </dl>
                </div>
              </div>

              <div className="lg:col-span-7">
                {submittedData ? (
                  <div className="space-y-6" role="status" aria-live="polite">
                    <TransactionReceiptCard
                      title="Reçu de Demande Technique"
                      overviewRows={[
                        { label: 'Type de dossier', value: 'Demande de devis' },
                        { label: 'Destinataire', value: submittedData.snapshot.office },
                        { label: 'Pôle d’activité', value: submittedData.snapshot.sector },
                        {
                          label: 'Demandeur',
                          value: submittedData.snapshot.fullName,
                          subValue: submittedData.snapshot.phone,
                        },
                      ]}
                      detailRows={[
                        { label: 'Statut', value: 'Enregistré', isStatus: true },
                        { label: 'Date et heure', value: submittedData.timestamp },
                        { label: 'Référence dossier', value: submittedData.ref, isMono: true },
                        { label: 'Courriel', value: submittedData.snapshot.email },
                        {
                          label: 'Organisation',
                          value: submittedData.snapshot.organization || 'Particulier / Maître d’ouvrage',
                        },
                        { label: 'Objet', value: submittedData.snapshot.subject },
                        { label: 'Message', value: submittedData.snapshot.message },
                      ]}
                      footerNote={`Transmission directe à ${COMPANY_INFO.email}`}
                    />

                    <div className="flex flex-wrap items-center justify-center gap-3">
                      <a
                        href={mailtoHref}
                        className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold bg-amber-600 text-white rounded-md hover:bg-amber-500 transition-colors"
                      >
                        <Mail className="w-4 h-4" aria-hidden="true" />
                        Envoyer par courriel ({COMPANY_INFO.email})
                      </a>
                      <button
                        type="button"
                        onClick={handleReset}
                        className="px-5 py-2.5 text-sm font-semibold border border-slate-300 bg-white text-slate-800 rounded-md hover:bg-slate-50 transition-colors"
                      >
                        Nouvelle demande
                      </button>
                    </div>
                  </div>
                ) : (
                  <form
                    onSubmit={handleSubmit}
                    noValidate
                    className="bg-white border border-slate-200 rounded-lg p-6 sm:p-8 space-y-5"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="fullName"
                          className="block text-sm font-medium text-slate-800 mb-1.5"
                        >
                          Nom et prénom <span className="text-amber-700">*</span>
                        </label>
                        <input
                          id="fullName"
                          type="text"
                          value={form.fullName}
                          onChange={(e) => {
                            setForm({ ...form, fullName: e.target.value });
                            if (errors.fullName) setErrors({ ...errors, fullName: undefined });
                          }}
                          placeholder="Ex. : Koné Ibrahim"
                          className={`w-full px-3.5 py-2.5 text-sm rounded-md border bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-600 ${
                            errors.fullName ? 'border-red-600' : 'border-slate-300'
                          }`}
                        />
                        {errors.fullName && (
                          <p className="mt-1.5 text-xs text-red-700 flex items-center gap-1">
                            <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            <span>{errors.fullName}</span>
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="organization"
                          className="block text-sm font-medium text-slate-800 mb-1.5"
                        >
                          Entreprise / Institution
                        </label>
                        <input
                          id="organization"
                          type="text"
                          value={form.organization}
                          onChange={(e) =>
                            setForm({ ...form, organization: e.target.value })
                          }
                          placeholder="Ex. : Direction Régionale / Société"
                          className="w-full px-3.5 py-2.5 text-sm rounded-md border border-slate-300 bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-600"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="email"
                          className="block text-sm font-medium text-slate-800 mb-1.5"
                        >
                          Adresse courriel <span className="text-amber-700">*</span>
                        </label>
                        <input
                          id="email"
                          type="email"
                          value={form.email}
                          onChange={(e) => {
                            setForm({ ...form, email: e.target.value });
                            if (errors.email) setErrors({ ...errors, email: undefined });
                          }}
                          placeholder="nom@domaine.ci"
                          className={`w-full px-3.5 py-2.5 text-sm rounded-md border bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-600 ${
                            errors.email ? 'border-red-600' : 'border-slate-300'
                          }`}
                        />
                        {errors.email && (
                          <p className="mt-1.5 text-xs text-red-700 flex items-center gap-1">
                            <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            <span>{errors.email}</span>
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="phone"
                          className="block text-sm font-medium text-slate-800 mb-1.5"
                        >
                          Téléphone <span className="text-amber-700">*</span>
                        </label>
                        <input
                          id="phone"
                          type="tel"
                          value={form.phone}
                          onChange={(e) => {
                            setForm({ ...form, phone: e.target.value });
                            if (errors.phone) setErrors({ ...errors, phone: undefined });
                          }}
                          placeholder="(+225) 07 00 00 00 00"
                          className={`w-full px-3.5 py-2.5 text-sm rounded-md border bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-600 ${
                            errors.phone ? 'border-red-600' : 'border-slate-300'
                          }`}
                        />
                        {errors.phone && (
                          <p className="mt-1.5 text-xs text-red-700 flex items-center gap-1">
                            <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            <span>{errors.phone}</span>
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="office"
                          className="block text-sm font-medium text-slate-800 mb-1.5"
                        >
                          Bureau destinataire
                        </label>
                        <select
                          id="office"
                          value={form.office}
                          onChange={(e) => setForm({ ...form, office: e.target.value })}
                          className="w-full px-3.5 py-2.5 text-sm rounded-md border border-slate-300 bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-600"
                        >
                          {OFFICES.map((o) => {
                            const label = `${o.role} — ${o.city}`;
                            return (
                              <option key={o.id} value={label}>
                                {label}
                              </option>
                            );
                          })}
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="sector"
                          className="block text-sm font-medium text-slate-800 mb-1.5"
                        >
                          Pôle d’activité
                        </label>
                        <select
                          id="sector"
                          value={form.sector}
                          onChange={(e) => setForm({ ...form, sector: e.target.value })}
                          className="w-full px-3.5 py-2.5 text-sm rounded-md border border-slate-300 bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-600"
                        >
                          <option value="Bâtiment">Bâtiment</option>
                          <option value="Travaux Publics (TP)">Travaux Publics (TP)</option>
                          <option value="Électricité">Électricité</option>
                          <option value="Adduction Eau Potable (AEP)">
                            Adduction Eau Potable (AEP)
                          </option>
                          <option value="Politique Qualité / Certification">
                            Politique Qualité / Certification
                          </option>
                          <option value="Partenariat / Autre">Partenariat / Autre</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="subject"
                        className="block text-sm font-medium text-slate-800 mb-1.5"
                      >
                        Objet de la demande <span className="text-amber-700">*</span>
                      </label>
                      <input
                        id="subject"
                        type="text"
                        value={form.subject}
                        onChange={(e) => {
                          setForm({ ...form, subject: e.target.value });
                          if (errors.subject) setErrors({ ...errors, subject: undefined });
                        }}
                        placeholder="Ex. : Demande de devis pour travaux de voirie et assainissement"
                        className={`w-full px-3.5 py-2.5 text-sm rounded-md border bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-600 ${
                          errors.subject ? 'border-red-600' : 'border-slate-300'
                        }`}
                      />
                      {errors.subject && (
                        <p className="mt-1.5 text-xs text-red-700 flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.subject}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="message"
                        className="block text-sm font-medium text-slate-800 mb-1.5"
                      >
                        Message détaillé <span className="text-amber-700">*</span>
                      </label>
                      <textarea
                        id="message"
                        rows={5}
                        value={form.message}
                        onChange={(e) => {
                          setForm({ ...form, message: e.target.value });
                          if (errors.message) setErrors({ ...errors, message: undefined });
                        }}
                        placeholder="Précisez la localisation du chantier, la nature des travaux et les délais souhaités..."
                        className={`w-full px-3.5 py-2.5 text-sm rounded-md border bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-600 ${
                          errors.message ? 'border-red-600' : 'border-slate-300'
                        }`}
                      />
                      {errors.message && (
                        <p className="mt-1.5 text-xs text-red-700 flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.message}</span>
                        </p>
                      )}
                    </div>

                    <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <p className="text-xs text-slate-500">
                        Les champs marqués <span className="text-amber-700 font-semibold">*</span> sont obligatoires.
                      </p>
                      <button
                        type="submit"
                        className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold bg-slate-900 text-white rounded-md hover:bg-amber-600 transition-colors whitespace-nowrap shrink-0"
                      >
                        <Send className="w-4 h-4" aria-hidden="true" />
                        Envoyer la demande
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          ) : (
            /* Wave Receipt & Payment Design Tab */
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-6 bg-white border border-slate-200 rounded-lg p-6 sm:p-8 space-y-5">
                <div>
                  <h3 className="font-display text-xl font-bold text-slate-900">
                    Éditer un reçu de règlement Wave
                  </h3>
                  <p className="text-sm text-slate-600 mt-1">
                    Renseignez vos informations pour générer un reçu structuré (frais d’appel d’offres, étude technique ou prestation EKDS Nouvelle).
                  </p>
                </div>

                <form onSubmit={handleWaveSubmit} noValidate className="space-y-4">
                  <div>
                    <label
                      htmlFor="wave-service"
                      className="block text-sm font-medium text-slate-800 mb-1.5"
                    >
                      Prestation / Marchand
                    </label>
                    <select
                      id="wave-service"
                      value={waveForm.serviceType}
                      onChange={(e) => {
                        const found = WAVE_SERVICES.find((s) => s.label === e.target.value);
                        setWaveForm({
                          ...waveForm,
                          serviceType: e.target.value,
                          amount: found ? found.defaultAmount : waveForm.amount,
                        });
                      }}
                      className="w-full px-3.5 py-2.5 text-sm rounded-md border border-slate-300 bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-600"
                    >
                      {WAVE_SERVICES.map((s) => (
                        <option key={s.label} value={s.label}>
                          {s.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="wave-name"
                        className="block text-sm font-medium text-slate-800 mb-1.5"
                      >
                        Nom de l’acheteur <span className="text-amber-700">*</span>
                      </label>
                      <input
                        id="wave-name"
                        type="text"
                        value={waveForm.buyerName}
                        onChange={(e) => {
                          setWaveForm({ ...waveForm, buyerName: e.target.value });
                          if (waveErrors.buyerName)
                            setWaveErrors({ ...waveErrors, buyerName: undefined });
                        }}
                        placeholder="Ex. : Wonnan S"
                        className={`w-full px-3.5 py-2.5 text-sm rounded-md border bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-600 ${
                          waveErrors.buyerName ? 'border-red-600' : 'border-slate-300'
                        }`}
                      />
                      {waveErrors.buyerName && (
                        <p className="mt-1 text-xs text-red-700 flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{waveErrors.buyerName}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="wave-phone"
                        className="block text-sm font-medium text-slate-800 mb-1.5"
                      >
                        Numéro Wave <span className="text-amber-700">*</span>
                      </label>
                      <input
                        id="wave-phone"
                        type="tel"
                        value={waveForm.buyerPhone}
                        onChange={(e) => {
                          setWaveForm({ ...waveForm, buyerPhone: e.target.value });
                          if (waveErrors.buyerPhone)
                            setWaveErrors({ ...waveErrors, buyerPhone: undefined });
                        }}
                        placeholder="07 00 00 00 00"
                        className={`w-full px-3.5 py-2.5 text-sm rounded-md border bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-600 ${
                          waveErrors.buyerPhone ? 'border-red-600' : 'border-slate-300'
                        }`}
                      />
                      {waveErrors.buyerPhone && (
                        <p className="mt-1 text-xs text-red-700 flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{waveErrors.buyerPhone}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="wave-amount"
                        className="block text-sm font-medium text-slate-800 mb-1.5"
                      >
                        Montant (F CFA) <span className="text-amber-700">*</span>
                      </label>
                      <input
                        id="wave-amount"
                        type="text"
                        inputMode="numeric"
                        value={waveForm.amount}
                        onChange={(e) => {
                          setWaveForm({ ...waveForm, amount: e.target.value });
                          if (waveErrors.amount)
                            setWaveErrors({ ...waveErrors, amount: undefined });
                        }}
                        placeholder="10000"
                        className={`w-full px-3.5 py-2.5 text-sm font-mono rounded-md border bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-600 ${
                          waveErrors.amount ? 'border-red-600' : 'border-slate-300'
                        }`}
                      />
                      {waveErrors.amount && (
                        <p className="mt-1 text-xs text-red-700 flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{waveErrors.amount}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="wave-ref"
                        className="block text-sm font-medium text-slate-800 mb-1.5"
                      >
                        N° Dossier / Marché
                      </label>
                      <input
                        id="wave-ref"
                        type="text"
                        value={waveForm.dossierRef}
                        onChange={(e) =>
                          setWaveForm({ ...waveForm, dossierRef: e.target.value })
                        }
                        className="w-full px-3.5 py-2.5 text-sm font-mono rounded-md border border-slate-300 bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-600"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold bg-slate-900 text-white rounded-md hover:bg-amber-600 transition-colors"
                  >
                    <Receipt className="w-4 h-4" aria-hidden="true" />
                    Générer le reçu de transaction
                  </button>
                </form>
              </div>

              <div className="lg:col-span-6">
                <TransactionReceiptCard
                  title="Reçu de Transaction"
                  brandLabel="EKDS Nouvelle"
                  showWaveBadge
                  overviewRows={[
                    { label: 'Type de transaction', value: 'Paiement' },
                    {
                      label: 'Marchand',
                      value: generatedReceipt
                        ? generatedReceipt.data.serviceType
                        : waveForm.serviceType,
                    },
                    { label: 'Montant', value: formatCFA(activeReceiptAmount) },
                    {
                      label: 'Acheteur',
                      value: generatedReceipt?.data.buyerName || waveForm.buyerName || 'Client EKDS',
                      subValue:
                        generatedReceipt?.data.buyerPhone || waveForm.buyerPhone || '07 00 00 00 00',
                    },
                  ]}
                  detailRows={[
                    { label: 'Statut', value: 'Effectué', isStatus: true },
                    { label: 'Frais', value: '0F' },
                    {
                      label: 'Date et heure',
                      value: generatedReceipt?.timestamp || formatTimestamp(),
                    },
                    {
                      label: 'Code de validation',
                      value: generatedReceipt?.rechargeCode || '2426 7355 8813 8572 4663',
                      isMono: true,
                    },
                    {
                      label: 'Numéro de dossier',
                      value: generatedReceipt?.data.dossierRef || waveForm.dossierRef,
                      isMono: true,
                    },
                    { label: 'Montant HT', value: formatCFA(receiptHt) },
                    { label: 'TVA (18%)', value: formatCFA(receiptTva) },
                    {
                      label: 'Référence de transaction',
                      value: generatedReceipt?.txRef || '017456af82b9a89a4795',
                      isMono: true,
                    },
                    {
                      label: 'Message',
                      value:
                        'Merci pour votre confiance. Votre reçu EKDS Nouvelle est valable auprès de nos bureaux à Korhogo et Abidjan.',
                    },
                    {
                      label: 'ID de la Transaction Wave',
                      value: generatedReceipt?.txId || 'T_EKDS6VRTKPHSTEU5',
                      isMono: true,
                    },
                  ]}
                  footerNote="En partenariat avec nos services financiers · EKDS Nouvelle SAU"
                />
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
