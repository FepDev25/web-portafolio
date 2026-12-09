import React, { useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Code2,
  ExternalLink,
  FolderGit2,
  Maximize2,
  X,
} from 'lucide-react';
import {
  EXPLORER_PROJECTS,
  ExplorerProject,
  ExplorerScreenshot,
  Language,
  UI_STRINGS,
} from '../data/portfolioData';

interface ProjectExplorerSectionProps {
  lang: Language;
}

interface ExplorerLightboxState {
  projectTitle: string;
  screenshot: ExplorerScreenshot;
}

const ExplorerCard: React.FC<{
  proj: ExplorerProject;
  lang: Language;
  onOpenLightbox: (state: ExplorerLightboxState) => void;
}> = ({ proj, lang, onOpenLightbox }) => {
  const [slideIdx, setSlideIdx] = useState(0);
  const t = UI_STRINGS[lang];
  const currentShot = proj.screenshots[slideIdx] || proj.screenshots[0];
  const hasMultiple = proj.screenshots.length > 1;

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    setSlideIdx((prev) =>
      prev === 0 ? proj.screenshots.length - 1 : prev - 1
    );
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    setSlideIdx((prev) =>
      prev === proj.screenshots.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <article
      className="min-w-0 flex flex-col overflow-hidden rounded-2xl border transition-all hover:-translate-y-0.5"
      style={{
        backgroundColor: 'var(--bg-surface)',
        borderColor: 'var(--border-strong)',
        boxShadow: 'var(--shadow-card)',
      }}
    >
      {/* Vista visual protagonista con Lightbox */}
      <div
        onClick={() =>
          onOpenLightbox({
            projectTitle: proj.title,
            screenshot: currentShot,
          })
        }
        className="group relative aspect-16/10 w-full cursor-pointer overflow-hidden border-b bg-slate-950"
        style={{ borderColor: 'var(--border-hairline)' }}
      >
        <img
          src={currentShot.src}
          alt={currentShot.caption[lang]}
          className={`h-full w-full transition-transform duration-300 group-hover:scale-[1.02] ${
            currentShot.fit === 'contain'
              ? 'object-contain bg-slate-950'
              : 'object-cover object-top'
          } ${currentShot.pixelated ? '[image-rendering:pixelated]' : ''}`}
        />

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onOpenLightbox({
              projectTitle: proj.title,
              screenshot: currentShot,
            });
          }}
          className="absolute right-3 top-3 inline-flex h-7 w-7 items-center justify-center rounded-lg border border-white/20 bg-slate-950/75 text-white backdrop-blur-xs transition-colors hover:bg-slate-900 cursor-pointer"
          title={t.btnZoomSlide}
          aria-label={t.btnZoomSlide}
        >
          <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
        </button>

        {hasMultiple ? (
          <div className="absolute bottom-3 right-3 flex items-center gap-1 rounded-lg border border-white/15 bg-slate-950/80 px-1.5 py-1 text-white backdrop-blur-xs">
            <button
              type="button"
              onClick={handlePrev}
              className="inline-flex h-5 w-5 items-center justify-center rounded hover:bg-white/15 cursor-pointer"
              aria-label="Captura anterior"
            >
              <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
            <span className="font-mono-tech px-1 text-[10.5px] font-semibold">
              {slideIdx + 1}/{proj.screenshots.length}
            </span>
            <button
              type="button"
              onClick={handleNext}
              className="inline-flex h-5 w-5 items-center justify-center rounded hover:bg-white/15 cursor-pointer"
              aria-label="Siguiente captura"
            >
              <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        ) : null}
      </div>

      {/* Cuerpo compacto */}
      <div className="flex flex-1 flex-col justify-between p-4 sm:p-6">
        <div>
          <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
            <span
              className="font-mono-tech inline-flex items-center gap-1.5 text-[11px] font-semibold"
              style={{ color: 'var(--accent-primary)' }}
            >
              <FolderGit2 className="h-3.5 w-3.5" aria-hidden="true" />
              {proj.categoryLabel[lang]}
            </span>
            <span
              className="font-mono-tech rounded-full border px-2.5 py-0.5 text-[10.5px] font-medium"
              style={{
                backgroundColor: 'var(--bg-subtle)',
                borderColor: 'var(--border-hairline)',
                color: 'var(--text-secondary)',
              }}
            >
              {proj.statusBadge[lang]}
            </span>
          </div>

          <h3
            className="text-lg font-extrabold tracking-tight"
            style={{ color: 'var(--text-primary)' }}
          >
            {proj.title}
          </h3>

          <p
            className="mt-2 text-[13.5px] leading-relaxed"
            style={{ color: 'var(--text-secondary)' }}
          >
            {proj.description[lang]}
          </p>
        </div>

        <div className="mt-4 space-y-3.5">
          {/* Stack Chips */}
          <div
            className="flex flex-wrap gap-1.5 border-t pt-3.5"
            style={{ borderColor: 'var(--border-hairline)' }}
          >
            {proj.stack.map((tech) => (
              <span
                key={tech}
                className="font-mono-tech rounded border px-2 py-0.5 text-[10.5px]"
                style={{
                  backgroundColor: 'var(--bg-canvas)',
                  borderColor: 'var(--border-hairline)',
                  color: 'var(--text-secondary)',
                }}
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Enlaces */}
          <div className="flex flex-wrap items-center gap-2.5 pt-0.5">
            {proj.demoUrl ? (
              <a
                href={proj.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-bold text-white shadow-xs transition-opacity hover:opacity-90"
                style={{ backgroundColor: 'var(--accent-primary)' }}
              >
                <span>{lang === 'es' ? 'Ver Demo' : 'Live Demo'}</span>
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
            ) : null}
            <a
              href={proj.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors hover:opacity-85"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-strong)',
                color: 'var(--text-primary)',
              }}
            >
              <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>GitHub</span>
            </a>
          </div>
        </div>
      </div>
    </article>
  );
};

export const ProjectExplorerSection: React.FC<ProjectExplorerSectionProps> = ({
  lang,
}) => {
  const [lightbox, setLightbox] = useState<ExplorerLightboxState | null>(null);
  const t = UI_STRINGS[lang];

  return (
    <section
      id="explorador"
      className="border-b py-16 sm:py-20"
      style={{ borderColor: 'var(--border-hairline)' }}
    >
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
        <div className="mb-9 max-w-2xl">
          <div
            className="font-mono-tech mb-2 text-xs font-bold"
            style={{ color: 'var(--accent-primary)' }}
          >
            {t.explorerEyebrow}
          </div>
          <h2
            className="text-2xl sm:text-3xl font-extrabold tracking-tight"
            style={{ color: 'var(--text-primary)' }}
          >
            {t.explorerTitle}
          </h2>
          <p
            className="mt-2 text-[15px] leading-relaxed"
            style={{ color: 'var(--text-secondary)' }}
          >
            {t.explorerSubtitle}
          </p>
        </div>

        {/* Grid 2x2 sin filtros */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {EXPLORER_PROJECTS.map((proj) => (
            <ExplorerCard
              key={proj.id}
              proj={proj}
              lang={lang}
              onOpenLightbox={setLightbox}
            />
          ))}
        </div>
      </div>

      {/* Modal Lightbox */}
      {lightbox ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-3 sm:p-4 backdrop-blur-xs"
          onClick={() => setLightbox(null)}
          role="dialog"
          aria-modal="true"
          aria-label={lightbox.projectTitle}
        >
          <div
            className="flex max-h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border bg-slate-900 text-white shadow-2xl"
            style={{ borderColor: 'rgba(148, 163, 184, 0.3)' }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex shrink-0 items-center justify-between gap-3 border-b border-slate-800 px-4 sm:px-5 py-3.5">
              <div className="min-w-0">
                <div className="font-mono-tech text-xs text-blue-400">
                  {lightbox.projectTitle}
                </div>
                <div className="text-sm font-medium text-slate-200">
                  {lightbox.screenshot.caption[lang]}
                </div>
              </div>
              <button
                type="button"
                onClick={() => setLightbox(null)}
                className="shrink-0 rounded-lg border border-slate-700 p-1.5 text-slate-300 hover:bg-slate-800 cursor-pointer"
                aria-label="Cerrar vista ampliada"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="overflow-y-auto p-4 sm:p-6">
              <img
                src={lightbox.screenshot.src}
                alt={lightbox.screenshot.caption[lang]}
                className={`max-h-[72vh] w-full rounded-lg bg-slate-950 object-contain ${
                  lightbox.screenshot.pixelated
                    ? '[image-rendering:pixelated]'
                    : ''
                }`}
              />
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
};
