import React from 'react';
import {
  Award,
  ExternalLink,
  Languages,
  ShieldCheck,
} from 'lucide-react';
import {
  CERTIFICATIONS_LIST,
  Language,
  UI_STRINGS,
} from '../data/portfolioData';

interface EngineeringMatrixSectionProps {
  lang: Language;
}

export const EngineeringMatrixSection: React.FC<
  EngineeringMatrixSectionProps
> = ({ lang }) => {
  const t = UI_STRINGS[lang];
  const isEs = lang === 'es';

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
              className="font-mono-tech inline-flex items-center gap-2.5 self-start rounded-xl border px-4 py-2.5 text-xs font-semibold"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-strong)',
                color: 'var(--text-primary)',
              }}
            >
              <Languages
                className="h-4 w-4"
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

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
            {CERTIFICATIONS_LIST.map((cert) => (
              <article
                key={cert.id}
                className="flex flex-col justify-between rounded-xl border p-5"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border-strong)',
                  boxShadow: 'var(--shadow-card)',
                }}
              >
                <div>
                  <div className="mb-2.5 flex items-center justify-between gap-2">
                    <span
                      className="font-mono-tech inline-flex items-center gap-1 text-[11px] font-bold"
                      style={{ color: 'var(--accent-primary)' }}
                    >
                      <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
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
                  className="mt-4 flex items-center justify-between border-t pt-3"
                  style={{ borderColor: 'var(--border-hairline)' }}
                >
                  <span
                    className="font-mono-tech inline-flex items-center gap-1 text-[11px] font-semibold"
                    style={{ color: 'var(--emerald-text)' }}
                  >
                    <Award className="h-3.5 w-3.5" aria-hidden="true" />
                    {cert.status[lang]}
                  </span>

                  {cert.credentialUrl ? (
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono-tech inline-flex items-center gap-1 text-[11px] font-semibold"
                      style={{ color: 'var(--accent-primary)' }}
                    >
                      <span>DOI</span>
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  ) : null}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
