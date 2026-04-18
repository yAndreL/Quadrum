import { ChevronDown } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { useAnimacaoHero } from '../hooks/useAnimacaoHero';
import { useAnimacaoIndicadorScrollHero } from '../hooks/useAnimacaoIndicadorScrollHero';

/** Duração desejada de um loop completo do vídeo do hero (segundos). */
const hot_duracaoLoopVideoHeroSegundos = 12;

type Props = {
  animacaoAtiva: boolean;
};

export function HeroLanding({ animacaoAtiva }: Props) {
  const containerRef = useRef<HTMLElement>(null);
  const videoHeroRef = useRef<HTMLVideoElement>(null);
  const indicadorScrollRef = useRef<HTMLDivElement>(null);
  useAnimacaoHero({ containerRef, ativo: animacaoAtiva });
  useAnimacaoIndicadorScrollHero({ alvoRef: indicadorScrollRef, ativo: animacaoAtiva });

  useEffect(() => {
    if (!animacaoAtiva) return;
    const w_video = videoHeroRef.current;
    if (!w_video) return;

    const fnc_hero_ajustaVelocidadeVideoParaDuracaoAlvo = () => {
      const w_duracao = w_video.duration;
      if (!Number.isFinite(w_duracao) || w_duracao <= 0.05) return;
      const w_taxa = w_duracao / hot_duracaoLoopVideoHeroSegundos;
      w_video.playbackRate = Math.min(Math.max(w_taxa, 0.0625), 4);
    };

    w_video.addEventListener('loadedmetadata', fnc_hero_ajustaVelocidadeVideoParaDuracaoAlvo);
    if (w_video.readyState >= HTMLMediaElement.HAVE_METADATA) {
      fnc_hero_ajustaVelocidadeVideoParaDuracaoAlvo();
    }
    return () => w_video.removeEventListener('loadedmetadata', fnc_hero_ajustaVelocidadeVideoParaDuracaoAlvo);
  }, [animacaoAtiva]);

  return (
    <section
      id="topo"
      ref={containerRef}
      className="relative flex h-[calc(100dvh-4rem)] max-h-[calc(100dvh-4rem)] shrink-0 flex-col overflow-hidden scroll-mt-20 border-b border-white/10"
    >
      {/* overflow só no fundo: o indicador “scroll” fica fora e o translateY não é recortado */}
      <div className="absolute inset-0 z-0 overflow-hidden" aria-hidden>
        <div className="absolute inset-0 bg-[var(--oh-midnight)]" />

        {/* Mobile: imagem estática (nova arte) */}
        <div className="oh-foto-paisagem-quadrum absolute inset-0 lg:hidden" />

        {/* Desktop: vídeo em loop (respeita redução de movimento → imagem) */}
        {animacaoAtiva ? (
          <video
            ref={videoHeroRef}
            className="absolute inset-0 hidden h-full w-full scale-[1.08] object-cover object-[74%_44%] lg:block"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-hidden
          >
            <source src={`${import.meta.env.BASE_URL}hero-quadrum.mp4`} type="video/mp4" />
          </video>
        ) : (
          <div className="oh-foto-paisagem-quadrum absolute inset-0 hidden lg:block" />
        )}

        <div className="oh-hero-scrim-left pointer-events-none absolute inset-0 z-[1]" />
        <div
          className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-b from-transparent via-transparent to-[var(--oh-midnight)]/40"
        />
      </div>

      <div className="relative z-10 mx-auto flex min-h-0 w-full max-w-7xl flex-1 flex-col justify-center px-4 pb-24 pt-20 sm:px-6 sm:pb-28 sm:pt-24 lg:px-8">
        <div className="max-w-xl text-left lg:max-w-[min(28rem,46%)]">
          <p className="hero-anim oh-mono text-xs font-medium uppercase tracking-[0.2em] text-[var(--oh-glow)]/85">
            Quadrum
          </p>

          <div
            className={`hero-anim mt-5 flex flex-wrap items-center gap-x-3 gap-y-2 rounded-xl border border-[var(--oh-border)] px-5 py-4 text-sm leading-snug text-[var(--oh-ink)] backdrop-blur-sm sm:text-[0.9rem] ${animacaoAtiva ? 'opacity-0' : 'opacity-100'}`}
            style={{ backgroundColor: 'var(--oh-banner)' }}
          >
            <span className="min-w-0 flex-1 text-pretty text-[var(--oh-ink)]/95">
              Quando o próximo passo inclui a evidência certa, “feito” deixa de ser opinião — vira registro.
            </span>
            <span className="hidden shrink-0 text-[var(--oh-glow)]/35 sm:inline" aria-hidden>
              ·
            </span>
            <a
              href="#faq"
              className="shrink-0 whitespace-nowrap font-semibold text-[var(--oh-yellow)] underline decoration-[var(--oh-yellow)]/50 underline-offset-2 transition-opacity hover:opacity-90 cursor-pointer"
            >
              Ler FAQ
            </a>
          </div>

          <h1
            className={`hero-anim mt-8 text-balance text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl md:text-[3.1rem] ${animacaoAtiva ? 'opacity-0' : 'opacity-100'}`}
          >
            <span className="bg-gradient-to-r from-[#ffe9a8] via-[#ffd580] to-[#ff8c69] bg-clip-text text-transparent">
              Qual o próximo passo
            </span>
          </h1>

          <p
            className={`hero-anim mt-6 max-w-md text-pretty text-base leading-relaxed text-[var(--oh-ink-soft)] sm:text-lg ${animacaoAtiva ? 'opacity-0' : 'opacity-100'}`}
          >
            <span className="font-semibold text-[var(--oh-glow)]">Quadrum</span> deixa a sequência óbvia no painel — e
            só libera o fechamento quando a evidência pedida pela política entra no fluxo. Alertas para revisão humana,
            sem prometer milagre antifraude.
          </p>

          <div
            className={`hero-anim mt-10 flex max-w-md flex-col items-stretch gap-3 sm:flex-row sm:items-center ${animacaoAtiva ? 'opacity-0' : 'opacity-100'}`}
          >
            <a
              href="#cta"
              className="inline-flex cursor-pointer items-center justify-center rounded-xl bg-[var(--oh-yellow)] px-7 py-3.5 text-sm font-semibold text-[var(--oh-void)] shadow-[0_0_24px_rgba(255,213,128,0.25)] transition-[filter,transform] duration-200 hover:brightness-105 active:scale-[0.99] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--oh-yellow)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--oh-midnight)]"
            >
              Começar grátis
            </a>
            <a
              href="#produto"
              className="inline-flex cursor-pointer items-center justify-center rounded-xl border border-[var(--oh-glow)]/35 bg-[var(--oh-midnight)]/35 px-7 py-3.5 text-sm font-semibold text-[var(--oh-ink)] backdrop-blur-sm transition-colors duration-200 hover:border-[var(--oh-yellow)]/50 hover:bg-[var(--oh-midnight)]/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--oh-glow)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--oh-midnight)]"
            >
              Ver produto
            </a>
          </div>

          <p
            className={`hero-anim mt-8 text-sm text-[var(--oh-ink-soft)] ${animacaoAtiva ? 'opacity-0' : 'opacity-100'}`}
          >
            Precisa de implantação dedicada ou SSO?{' '}
            <a
              href="mailto:contato@quadrum.exemplo"
              className="font-semibold text-[var(--oh-yellow)] underline decoration-[var(--oh-yellow)]/40 underline-offset-2 cursor-pointer hover:opacity-90"
            >
              Fale conosco
            </a>
          </p>
        </div>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-12 z-20 flex justify-center pb-[max(0.25rem,env(safe-area-inset-bottom))] sm:bottom-16">
        <a
          href="#fluxos"
          className="pointer-events-auto flex flex-col items-center gap-0.5 text-[var(--oh-ink-soft)]/90 drop-shadow-[0_1px_8px_rgba(0,0,0,0.55)] transition-opacity hover:opacity-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--oh-yellow)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--oh-midnight)]"
          aria-label="Rolar a página para a próxima seção"
        >
          <div
            ref={indicadorScrollRef}
            className="flex flex-col items-center gap-2 will-change-transform"
          >
            <span className="oh-mono text-[10px] font-medium uppercase tracking-[0.38em] sm:text-xs">
              Scroll
            </span>
            <ChevronDown className="h-5 w-5 shrink-0" strokeWidth={1.15} aria-hidden />
          </div>
        </a>
      </div>
    </section>
  );
}
