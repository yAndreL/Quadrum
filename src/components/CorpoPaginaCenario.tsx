import type { ReactNode } from 'react';

/**
 * Fundo contínuo (mesma arte estática do hero), vinheta para contraste e grade sutil.
 * Conteúdo em z-index acima para glassmorphism nas seções filhas.
 */
export function CorpoPaginaCenario({ children }: { children: ReactNode }) {
  return (
    <div className="oh-corpo-pagina-cenario relative isolate">
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden>
        <div className="oh-foto-paisagem-quadrum absolute inset-0" />
        <div className="oh-corpo-vignette-bordas absolute inset-0" />
        <div className="oh-corpo-vignette-radial absolute inset-0" />
        <div className="oh-ascii-grid absolute inset-0 opacity-[0.07]" />
      </div>
      <div className="relative z-10">{children}</div>
    </div>
  );
}
