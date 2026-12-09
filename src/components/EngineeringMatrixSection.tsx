import React, { useEffect, useState } from 'react';
import {
  Award,
  ExternalLink,
  Eye,
  Languages,
  ShieldCheck,
  X,
} from 'lucide-react';
import {
  CERTIFICATIONS_LIST,
  CertificationItem,
  Language,
  UI_STRINGS,
} from '../data/portfolioData';

interface EngineeringMatrixSectionProps {
  lang: Language;
}

export const EngineeringMatrixSection: React.FC<
  EngineeringMatrixSectionProps
> = ({ lang }) => {
  const [activeModal, setActiveModal] = useState<{
    cert: CertificationItem;
    index: number;
  } | null>(null);
  const t = UI_STRINGS[lang];
  const isEs = lang === 'es';

  useEffect(() => {
    if (!activeModal) return;
    const total = activeModal.cert.certificates?.length ?? 0;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveModal(null);
      } else if (total > 1 && e.key === 'ArrowRight') {
        setActiveModal((prev) =>
          prev ? { ...prev, index: (prev.index + 1) % total } : null
        );
      } else if (total > 1 && e.key === 'ArrowLeft') {
        setActiveModal((prev) =>
          prev ? { ...prev, index: (prev.index - 1 + total) % total } : null
        );
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeModal]);

  const modalCertificates = activeModal?.cert.certificates ?? [];
  const currentMedia = activeModal
    ? modalCertificates[activeModal.index] || modalCertificates[0]
    : undefined;

  return (
    <section
      id="certificaciones"
      className="border-b py-16 sm:py-20"
      style={{ borderColor: 'var(--border-hairline)' }}
    >
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
        {/* Certificaciones, Cursos & Idiomas */}
        <div>
          <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <div
                className="font-mono-tech mb-2 text-xs font-bold"
                style={{ color: 'var(--accent-primary)' }}
              >
                {t.certsEyebrow}
              </div>
              <h2
                className="text-2xl sm:text-3xl font-extrabold tracking-tight"
                style={{ color: 'var(--text-primary)' }}
              >
                {t.certsTitle}
              </h2>
              <p
                className="mt-2 text-[15px] leading-relaxed"
                style={{ color: 'var(--text-secondary)' }}
              >
                {t.certsSubtitle}
              </p>
            </div>

            {/* Badge de Idiomas */}
            <div
              className="font-mono-tech inline-flex max-w-full items-center gap-2.5 self-start rounded-xl border px-4 py-2.5 text-xs font-semibold"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-strong)',
                color: 'var(--text-primary)',
              }}
            >
              <Languages
                className="h-4 w-4 shrink-0"
                style={{ color: 'var(--accent-primary)' }}
                aria-hidden="true"
              />
              <span>
                {isEs
                  ? 'Idiomas: Español (Nativo) • Inglés (B1 Técnico)'
                  : 'Languages: Spanish (Native) • English (B1 Working Proficiency)'}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {CERTIFICATIONS_LIST.map((cert) => (
              <article
                key={cert.id}
                className="min-w-0 flex flex-col justify-between rounded-xl border p-5"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border-strong)',
                  boxShadow: 'var(--shadow-card)',
                }}
              >
                <div>
                  <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
                    <span
                      className="font-mono-tech inline-flex items-center gap-1 text-[11px] font-bold"
                      style={{ color: 'var(--accent-primary)' }}
                    >
                      <ShieldCheck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      {cert.provider}
                    </span>
                    <span
                      className="font-mono-tech text-[10.5px]"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      {cert.dateLabel}
                    </span>
                  </div>

                  <h3
                    className="text-sm font-bold leading-snug"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {cert.title[lang]}
                  </h3>

                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {cert.focusAreas.map((area) => (
                      <span
                        key={area}
                        className="font-mono-tech rounded border px-2 py-0.5 text-[10px]"
                        style={{
                          backgroundColor: 'var(--bg-canvas)',
                          borderColor: 'var(--border-hairline)',
                          color: 'var(--text-secondary)',
                        }}
                      >
                        {area}
                      </span>
                    ))}
                  </div>
                </div>

                <div
                  className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t pt-3"
                  style={{ borderColor: 'var(--border-hairline)' }}
                >
                  <span
                    className="font-mono-tech inline-flex items-center gap-1 text-[11px] font-semibold"
                    style={{ color: 'var(--emerald-text)' }}
                  >
                    <Award className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    {cert.status[lang]}
                  </span>

                  <div className="flex flex-wrap items-center gap-2">
                    {cert.certificates && cert.certificates.length > 0 ? (
                      <button
                        type="button"
                        onClick={() => setActiveModal({ cert, index: 0 })}
                        className="font-mono-tech inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-[11px] font-semibold cursor-pointer transition-colors hover:opacity-85"
                        style={{
                          backgroundColor: 'var(--accent-soft)',
                          borderColor: 'var(--accent-border)',
                          color: 'var(--accent-primary)',
                        }}
                      >
                        <Eye className="h-3 w-3 shrink-0" aria-hidden="true" />
                        <span>
                          {cert.certificates.length > 1
                            ? isEs
                              ? `Certificados (${cert.certificates.length})`
                              : `Certificates (${cert.certificates.length})`
                            : isEs
                              ? 'Certificado'
                              : 'Certificate'}
                        </span>
                      </button>
                    ) : null}

                    {cert.credentialUrl ? (
                      <a
                        href={cert.credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-mono-tech inline-flex items-center gap-1 text-[11px] font-semibold"
                        style={{ color: 'var(--accent-primary)' }}
                      >
                        <span>
                          {cert.credentialLabel
                            ? cert.credentialLabel[lang]
                            : isEs
                              ? 'Credencial'
                              : 'Credential'}
                        </span>
                        <ExternalLink className="h-3 w-3 shrink-0" aria-hidden="true" />
                      </a>
                    ) : null}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
      {/* Modal Lightbox para Certificado(s) */}
      {activeModal && currentMedia ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-3 sm:p-4 backdrop-blur-xs"
          onClick={() => setActiveModal(null)}
          role="dialog"
          aria-modal="true"
          aria-label={activeModal.cert.title[lang]}
        >
          <div
            className="flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border bg-slate-900 text-white shadow-2xl"
            style={{ borderColor: 'rgba(148, 163, 184, 0.3)' }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex shrink-0 items-center justify-between gap-3 border-b border-slate-800 px-4 sm:px-5 py-3.5">
              <div className="min-w-0">
                <div className="font-mono-tech text-xs text-blue-400">
                  {activeModal.cert.provider}
                </div>
                <div className="text-sm font-bold text-white">
                  {activeModal.cert.title[lang]}
                </div>
              </div>
              <button
                type="button"
                onClick={() => setActiveModal(null)}
                className="shrink-0 rounded-lg border border-slate-700 p-1.5 text-slate-300 hover:bg-slate-800 cursor-pointer"
                aria-label={isEs ? 'Cerrar certificado' : 'Close certificate'}
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {modalCertificates.length > 1 ? (
              <div
                className="flex shrink-0 flex-wrap gap-1.5 border-b border-slate-800 bg-slate-950/60 px-4 sm:px-5 py-2.5"
                role="tablist"
                aria-label={activeModal.cert.provider}
              >
                {modalCertificates.map((item, idx) => {
                  const isActive = idx === activeModal.index;
                  return (
                    <button
                      key={item.image}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() =>
                        setActiveModal({ cert: activeModal.cert, index: idx })
                      }
                      className={`font-mono-tech rounded-md border px-2.5 py-1 text-xs font-semibold cursor-pointer transition-colors ${
                        isActive
                          ? 'border-blue-500 bg-blue-600 text-white'
                          : 'border-slate-700 bg-slate-900 text-slate-300 hover:bg-slate-800'
                      }`}
                    >
                      {item.label[lang]}
                    </button>
                  );
                })}
              </div>
            ) : null}

            <div className="overflow-y-auto p-4 sm:p-6">
              <img
                src={currentMedia.image}
                alt={currentMedia.caption[lang]}
                className="mx-auto max-h-[70vh] w-auto max-w-full rounded-lg bg-white object-contain shadow-lg"
              />
              <p className="mt-3 text-center text-xs leading-relaxed text-slate-300">
                {currentMedia.caption[lang]}
              </p>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
};
