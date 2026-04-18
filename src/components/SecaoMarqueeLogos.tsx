import type { SimpleIcon } from 'simple-icons';
import {
  siApple,
  siDiscord,
  siDocker,
  siFigma,
  siGithub,
  siGoogle,
  siNodedotjs,
  siNotion,
  siReact,
  siTailwindcss,
  siTelegram,
  siUbuntu,
  siVite,
  siWhatsapp,
} from 'simple-icons';
import { useMarqueeIntegracoesArrastavel } from '../hooks/useMarqueeIntegracoesArrastavel';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

/** Mesma cadência do antigo `oh-marca-scroll-esq` (85s por ciclo de meia largura) */
const hot_duracaoLoopMarcasSegundos = 85;

/** Sequência única para a faixa (SVG transparente via Simple Icons) */
const ICONS_INTEGRACOES = [
  siGoogle,
  siGithub,
  siDiscord,
  siWhatsapp,
  siTelegram,
  siUbuntu,
  siApple,
  siDocker,
  siReact,
  siNodedotjs,
  siFigma,
  siNotion,
  siVite,
  siTailwindcss,
] as const satisfies readonly SimpleIcon[];

const hot_repeticoesFaixaIcones = 5;

function fnc_corPreenchimentoIcone(w_hex: string): string {
  const w_limpo = w_hex.replace('#', '').toUpperCase();
  if (w_limpo === '000000' || w_limpo === '000' || w_limpo === '0') {
    return 'rgba(248, 250, 252, 0.92)';
  }
  return `#${w_limpo}`;
}

function fnc_repeteIconesMarcas(w_icones: readonly SimpleIcon[], w_vezes: number): SimpleIcon[] {
  return Array.from({ length: w_vezes }).flatMap(() => [...w_icones]);
}

function CelulaIconeMarca({ w_icone }: { w_icone: SimpleIcon }) {
  const w_preenchimento = fnc_corPreenchimentoIcone(w_icone.hex);

  return (
    <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-white/15 bg-transparent">
      <svg
        role="img"
        viewBox="0 0 24 24"
        xmlns="http://www.w3.org/2000/svg"
        className="h-9 w-9"
        aria-hidden
        focusable="false"
      >
        <title>{w_icone.title}</title>
        <path fill={w_preenchimento} d={w_icone.path} />
      </svg>
    </div>
  );
}

function FaixaMarcasInterativa({ w_idPrefixo }: { w_idPrefixo: string }) {
  const w_lista = fnc_repeteIconesMarcas(ICONS_INTEGRACOES, hot_repeticoesFaixaIcones);
  const {
    viewportRef,
    faixaMedicaoRef,
    trilhaRef,
    onPonteiroInicio,
    onPonteiroMovimento,
    onPonteiroFim,
    onPonteiroCancelar,
  } = useMarqueeIntegracoesArrastavel({ duracaoLoopSegundos: hot_duracaoLoopMarcasSegundos });

  return (
    <div className="relative py-2">
      <p className="mb-2 text-center text-[0.65rem] text-[var(--oh-ink-soft)]/90 sm:text-xs">
        Arraste a faixa horizontalmente — solte para retomar o movimento.
      </p>
      <div
        ref={viewportRef}
        className="relative cursor-grab touch-none select-none overflow-hidden rounded-lg active:cursor-grabbing"
        onPointerDown={onPonteiroInicio}
        onPointerMove={onPonteiroMovimento}
        onPointerUp={onPonteiroFim}
        onPointerCancel={onPonteiroCancelar}
        onPointerLeave={(e) => {
          if (e.buttons === 0) onPonteiroFim(e);
        }}
        style={{ touchAction: 'none' }}
      >
        <div ref={trilhaRef} className="oh-marquee-trilha flex w-max gap-8 sm:gap-10">
          <div ref={faixaMedicaoRef} className="flex shrink-0 gap-8 sm:gap-10">
            {w_lista.map((w_icone, w_i) => (
              <CelulaIconeMarca key={`${w_idPrefixo}-a-${w_icone.slug}-${w_i}`} w_icone={w_icone} />
            ))}
          </div>
          <div className="flex shrink-0 gap-8 sm:gap-10" aria-hidden>
            {w_lista.map((w_icone, w_i) => (
              <CelulaIconeMarca key={`${w_idPrefixo}-b-${w_icone.slug}-${w_i}`} w_icone={w_icone} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function GradeEstaticaUnica() {
  return (
    <div className="flex flex-wrap justify-center gap-6 px-4 py-2 sm:gap-8">
      {ICONS_INTEGRACOES.map((w_icone) => (
        <CelulaIconeMarca key={`est-${w_icone.slug}`} w_icone={w_icone} />
      ))}
    </div>
  );
}

/**
 * Seção de integrações: uma faixa de ícones em loop, largura total da viewport, sem vinheta nas bordas.
 */
export function SecaoMarqueeLogos() {
  const movimentoReduzido = usePrefersReducedMotion();

  return (
    <section
      data-reveal
      className="relative overflow-x-clip border-b border-white/10 bg-transparent py-14 sm:py-16"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.45]"
        aria-hidden
        style={{
          backgroundImage:
            'radial-gradient(circle at center, rgba(224, 247, 250, 0.06) 1px, transparent 1px)',
          backgroundSize: '24px 24px',
        }}
      />

      <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6">
        <span className="inline-block rounded-full border border-white/15 bg-white/[0.06] px-3 py-1 text-xs font-medium text-[var(--oh-ink)] backdrop-blur-sm sm:text-sm">
          Integrações
        </span>
        <h2 className="mt-4 text-balance text-2xl font-bold tracking-tight text-[var(--oh-ink)] sm:text-3xl md:text-4xl">
          Integre com as ferramentas que o time já usa
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-pretty text-sm leading-relaxed text-[var(--oh-ink-soft)] sm:text-base">
          Roadmap de conectores pensado para encaixar no fluxo de evidência — sem prometer milagre de plug‑and‑play
          para tudo de uma vez.
        </p>
        <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:justify-center">
          <a
            href="#cta"
            className="inline-flex cursor-pointer items-center justify-center rounded-xl bg-[var(--oh-yellow)] px-6 py-3 text-sm font-semibold text-[var(--oh-void)] transition-[filter] hover:brightness-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--oh-yellow)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--oh-cream)]"
          >
            Começar grátis
          </a>
          <a
            href="#produto"
            className="inline-flex cursor-pointer items-center justify-center rounded-xl border border-[var(--oh-glow)]/35 px-6 py-3 text-sm font-semibold text-[var(--oh-ink)] transition-colors hover:border-[var(--oh-yellow)]/45 hover:bg-white/[0.06] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--oh-glow)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--oh-cream)]"
          >
            Ver produto
          </a>
        </div>
      </div>

      {/* Largura total da viewport (sai do max-width do corpo) */}
      <div
        className="relative z-10 mt-10 w-screen max-w-[100vw] -translate-x-1/2 left-1/2 sm:mt-12"
        role="region"
        aria-label="Integrações ilustrativas em movimento"
      >
        {movimentoReduzido ? <GradeEstaticaUnica /> : <FaixaMarcasInterativa w_idPrefixo="faixa" />}
      </div>

      <p className="relative z-10 mx-auto mt-6 max-w-2xl px-4 text-center text-[0.65rem] leading-snug text-[var(--oh-ink-soft)]/85 sm:text-xs">
        Logotipos via{' '}
        <a
          href="https://simpleicons.org/"
          className="underline decoration-white/25 underline-offset-2 hover:decoration-white/50"
          target="_blank"
          rel="noreferrer"
        >
          Simple Icons
        </a>{' '}
        (CC0) — marcas pertencem aos respectivos titulares. Integrações reais seguem roadmap e contrato de API.
      </p>
    </section>
  );
}
