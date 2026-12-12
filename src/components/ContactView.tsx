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
} from 'lucide-react';
import { COMPANY_INFO, OFFICES, ProjectItem, QUOTE_RECIPIENT_EMAIL } from '../data/ekdsData';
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

export function ContactView({
  preselectedProject,
  onClearPreselectedProject,
}: ContactViewProps) {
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
  const [sendState, setSendState] = useState<'idle' | 'sending' | 'error'>('idle');
  const [sendError, setSendError] = useState<string | null>(null);


  useEffect(() => {
    if (preselectedProject) {
      const sectorMap: Record<string, string> = {
        batiment: 'Bâtiment',
        tp: 'Travaux Publics (TP)',
        electricite: 'Électricité',
        aep: 'Adduction Eau Potable (AEP)',
      };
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

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      next.fullName = 'Veuillez renseigner votre nom complet.';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!form.email.trim() || !emailRegex.test(form.email.trim())) {
      next.email = 'Veuillez saisir une adresse courriel valide.';
    }
    // Numéros ivoiriens à 10 chiffres ; l'indicatif 225 (ou +225) est accepté devant.
    let digits = form.phone.replace(/\D/g, '');
    if (digits.length === 13 && digits.startsWith('225')) digits = digits.slice(3);
    if (digits.length !== 10) {
      next.phone = 'Le numéro doit comporter 10 chiffres (ex. : 07 00 00 00 00).';
    }
    if (!form.subject.trim() || form.subject.trim().length < 4) {
      next.subject = 'Veuillez préciser l’objet de votre demande.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      next.message = 'Veuillez décrire votre besoin (minimum 10 caractères).';
    }
    return next;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0 || sendState === 'sending') {
      return;
    }

    const randomCode = Math.floor(1000 + Math.random() * 9000);
    const ref = `EKDS-${new Date().getFullYear()}-${randomCode}`;
    const timestamp = formatTimestamp();

    setSendState('sending');
    setSendError(null);
    try {
      // FormSubmit transmet le contenu par courriel à QUOTE_RECIPIENT_EMAIL.
      const res = await fetch(`https://formsubmit.co/ajax/${QUOTE_RECIPIENT_EMAIL}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          _subject: `Demande de devis ${ref} — ${form.subject}`,
          _template: 'table',
          _captcha: 'false',
          _replyto: form.email,
          'Référence': ref,
          'Date': timestamp,
          'Nom et prénom': form.fullName,
          'Entreprise / Institution': form.organization || 'Particulier / Maître d’ouvrage',
          'Courriel': form.email,
          'Téléphone': form.phone,
          'Bureau destinataire': form.office,
          'Pôle d’activité': form.sector,
          'Objet': form.subject,
          'Message': form.message,
        }),
      });
      const data = (await res.json().catch(() => ({}))) as { success?: string | boolean; message?: string };
      if (!res.ok || String(data.success) !== 'true') {
        throw new Error(data.message || `Erreur ${res.status}`);
      }
    } catch (err) {
      setSendState('error');
      setSendError(err instanceof Error ? err.message : String(err));
      return;
    }

    setSendState('idle');
    setSubmittedData({ ref, timestamp, snapshot: { ...form } });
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

  const mailtoHref = `mailto:${QUOTE_RECIPIENT_EMAIL}?subject=${encodeURIComponent(
    form.subject || 'Contact EKDS Nouvelle'
  )}&body=${encodeURIComponent(
    `Nom : ${form.fullName}\nOrganisation : ${form.organization || '-'}\nTéléphone : ${form.phone}\nBureau souhaité : ${form.office}\nPôle : ${form.sector}\n\n${form.message}`
  )}`;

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
            Retrouvez l’ensemble de nos coordonnées à Korhogo et Abidjan, et adressez-nous votre demande d’étude ou de devis.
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

        {/* Interactive Workspace Switcher: Demande de devis */}
        <section className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-4">
            <div>
              <p className="text-xs font-semibold text-amber-700 tracking-wide">
                Guichet en ligne
              </p>
              <h2 className="font-display text-2xl font-bold text-slate-900 mt-1">
                Formulaire de Contact & Demande de Devis
              </h2>
            </div>

          </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-5 space-y-6">
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  Vous préparez un dossier d’appel d’offres, un projet de construction, de voirie, d’électrification ou d’adduction d’eau potable ? Précisez votre besoin et le bureau de votre choix.
                </p>

                <div className="card p-6 space-y-4">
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
                        {OFFICES[0].phone}
                      </dd>
                    </div>
                    <div className="pt-3 flex justify-between gap-4">
                      <dt className="text-slate-500">Direction Cocody</dt>
                      <dd className="font-mono text-slate-900 tabular-nums">
                        {OFFICES[1].phone}
                      </dd>
                    </div>
                    <div className="pt-3 flex justify-between gap-4">
                      <dt className="text-slate-500">Treichville</dt>
                      <dd className="font-mono text-slate-900 tabular-nums">
                        {OFFICES[2].phone}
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
                        { label: "Statut", value: "Envoyé", isStatus: true },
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
                      footerNote={`Demande envoyée par courriel à ${QUOTE_RECIPIENT_EMAIL}`}
                    />

                    <div className="flex flex-wrap items-center justify-center gap-3">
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
                    className="card p-6 sm:p-8 space-y-5"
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
                        disabled={sendState === 'sending'}
                        className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold bg-slate-900 text-white rounded-md hover:bg-amber-600 transition-colors whitespace-nowrap shrink-0 disabled:cursor-wait disabled:opacity-70"
                      >
                        <Send className="w-4 h-4" aria-hidden="true" />
                        {sendState === 'sending' ? 'Envoi en cours…' : 'Envoyer la demande'}
                      </button>
                    </div>

                    {sendState === 'error' && (
                      <div role="alert" className="rounded-md border border-red-200 bg-red-50 p-4 text-sm text-red-800">
                        <p className="flex items-start gap-2 font-semibold">
                          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                          La demande n’a pas pu être envoyée.
                        </p>
                        {sendError && <p className="mt-1 pl-6 text-red-700">{sendError}</p>}
                        <p className="mt-2 pl-6">
                          Réessayez dans un instant, ou{' '}
                          <a href={mailtoHref} className="inline-flex items-center gap-1 font-semibold underline underline-offset-2">
                            <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                            envoyez-la depuis votre messagerie
                          </a>
                          .
                        </p>
                      </div>
                    )}
                  </form>
                )}
              </div>
            </div>
        </section>
      </div>
    </div>
  );
}
