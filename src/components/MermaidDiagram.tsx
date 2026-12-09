import React, { useEffect, useId, useRef, useState } from 'react';

interface MermaidDiagramProps {
  chart: string;
  theme: 'light' | 'dark';
  label?: string;
}

const THEME_CONFIG = {
  light: {
    primaryColor: '#EFF6FF',
    primaryTextColor: '#0F172A',
    primaryBorderColor: '#1D4ED8',
    lineColor: '#64748B',
    secondaryColor: '#F8FAFC',
    tertiaryColor: '#F1F5F9',
    edgeLabelBackground: '#FFFFFF',
    clusterBkg: '#F8FAFC',
    clusterBorder: '#CBD5E1',
    textColor: '#0F172A',
  },
  dark: {
    primaryColor: '#172554',
    primaryTextColor: '#F8FAFC',
    primaryBorderColor: '#3B82F6',
    lineColor: '#94A3B8',
    secondaryColor: '#1E293B',
    tertiaryColor: '#0F172A',
    edgeLabelBackground: '#111827',
    clusterBkg: '#0F172A',
    clusterBorder: '#334155',
    textColor: '#F8FAFC',
  },
} as const;

export const MermaidDiagram: React.FC<MermaidDiagramProps> = ({
  chart,
  theme,
  label,
}) => {
  const rawId = useId();
  const baseId = rawId.replace(/[^a-zA-Z0-9_-]/g, '') || 'diagram';
  const counterRef = useRef(0);
  const [svg, setSvg] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    counterRef.current += 1;
    const renderId = `mmd-${baseId}-${counterRef.current}`;

    const renderDiagram = async () => {
      try {
        const { default: mermaid } = await import('mermaid');
        if (cancelled) return;

        mermaid.initialize({
          startOnLoad: false,
          securityLevel: 'strict',
          theme: 'base',
          fontFamily: 'JetBrains Mono, ui-monospace, monospace',
          flowchart: {
            curve: 'basis',
            padding: 14,
            htmlLabels: true,
          },
          themeVariables: {
            ...THEME_CONFIG[theme],
            fontSize: '12px',
          },
        });

        const { svg: renderedSvg } = await mermaid.render(renderId, chart);
        if (!cancelled) {
          setSvg(renderedSvg);
          setError(null);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Diagram render error');
          setSvg(null);
        }
      }
    };

    renderDiagram();

    return () => {
      cancelled = true;
    };
  }, [baseId, chart, theme]);

  if (error) {
    return (
      <pre
        className="font-mono-tech overflow-x-auto rounded-lg border p-4 text-xs"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-hairline)',
          color: 'var(--text-secondary)',
        }}
      >
        {chart}
      </pre>
    );
  }

  if (!svg) {
    return (
      <div
        className="font-mono-tech flex min-h-[220px] items-center justify-center rounded-lg border text-xs"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-hairline)',
          color: 'var(--text-muted)',
        }}
      >
        Rendering architecture diagram...
      </div>
    );
  }

  return (
    <div
      className="w-full max-w-full overflow-x-auto py-2 [&_svg]:mx-auto [&_svg]:h-auto [&_svg]:min-w-[540px] sm:[&_svg]:min-w-0 sm:[&_svg]:max-w-full"
      aria-label={label}
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  );
};
