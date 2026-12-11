import { CheckSquare, Printer } from 'lucide-react';

export interface ReceiptRow {
  label: string;
  value: string;
  subValue?: string;
  isStatus?: boolean;
  isMono?: boolean;
}

interface TransactionReceiptCardProps {
  title: string;
  brandLabel?: string;
  showWaveBadge?: boolean;
  overviewRows: ReceiptRow[];
  detailRows: ReceiptRow[];
  footerNote?: string;
}

export function TransactionReceiptCard({
  title,
  brandLabel = 'EKDS Nouvelle',
  showWaveBadge = false,
  overviewRows,
  detailRows,
  footerNote = 'EKDS Nouvelle SAU · Côte d’Ivoire',
}: TransactionReceiptCardProps) {
  return (
    <div className="bg-[#F2F4F7] border border-slate-200 rounded-2xl p-4 sm:p-6 max-w-md mx-auto text-slate-900">
      {/* Header */}
      <div className="flex flex-col items-center text-center pt-1 pb-4">
        <div className="flex items-center gap-2 mb-2.5">
          {showWaveBadge ? (
            <div className="flex items-center gap-2">
              <span
                className="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-[#1DC4FF] text-slate-950 font-display font-extrabold text-sm"
                aria-hidden="true"
              >
                W
              </span>
              <span className="font-display text-lg font-bold tracking-tight text-slate-900">
                wave
              </span>
              <span className="text-slate-400 text-xs" aria-hidden="true">
                ×
              </span>
              <span className="font-display text-sm font-bold text-slate-800">
                {brandLabel}
              </span>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <span
                className="inline-flex items-center justify-center w-7 h-7 rounded-md bg-slate-900 text-amber-400 font-display font-bold text-xs"
                aria-hidden="true"
              >
                EK
              </span>
              <span className="font-display text-base font-bold text-slate-900">
                {brandLabel}
              </span>
            </div>
          )}
        </div>
        <h3 className="font-display text-lg font-bold text-slate-900">{title}</h3>
      </div>

      {/* Section: Aperçu */}
      <div className="space-y-2">
        <p className="text-xs font-medium text-slate-500 px-1">Aperçu</p>
        <div className="bg-white rounded-xl p-4 sm:p-5 border border-slate-200/70 space-y-3.5">
          {overviewRows.map((row) => (
            <div
              key={row.label}
              className="flex items-start justify-between gap-4 text-[13px] leading-snug"
            >
              <span className="font-medium text-slate-800 shrink-0">{row.label}</span>
              <div className="text-right text-slate-600">
                <p
                  className={`${row.isMono ? 'font-mono text-xs' : ''} tabular-nums font-medium text-slate-700`}
                >
                  {row.value}
                </p>
                {row.subValue && (
                  <p className="text-xs text-slate-500 tabular-nums mt-0.5">
                    {row.subValue}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Section: Détails */}
      <div className="space-y-2 mt-5">
        <p className="text-xs font-medium text-slate-500 px-1">Détails</p>
        <div className="bg-white rounded-xl p-4 sm:p-5 border border-slate-200/70 space-y-3.5">
          {detailRows.map((row) => (
            <div
              key={row.label}
              className="flex items-start justify-between gap-4 text-[13px] leading-snug"
            >
              <span className="font-medium text-slate-800 shrink-0">{row.label}</span>
              <div className="text-right text-slate-600 max-w-[62%] break-words">
                {row.isStatus ? (
                  <span className="inline-flex items-center justify-end gap-1.5 text-slate-700 font-medium">
                    <CheckSquare
                      className="w-4 h-4 text-emerald-600 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{row.value}</span>
                  </span>
                ) : (
                  <p
                    className={`${row.isMono ? 'font-mono text-xs' : ''} tabular-nums text-slate-600`}
                  >
                    {row.value}
                  </p>
                )}
                {row.subValue && (
                  <p className="text-xs text-slate-500 tabular-nums mt-0.5">
                    {row.subValue}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Footer & Print action */}
      <div className="mt-4 pt-2 flex flex-col items-center gap-3">
        <p className="text-[11px] text-slate-500 text-center">{footerNote}</p>
        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-700 hover:text-slate-950 px-3 py-1.5 rounded-md bg-white border border-slate-200 transition-colors print:hidden"
        >
          <Printer className="w-3.5 h-3.5" aria-hidden="true" />
          Imprimer le reçu
        </button>
      </div>
    </div>
  );
}
