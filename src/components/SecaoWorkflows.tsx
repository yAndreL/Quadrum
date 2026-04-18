import type { LucideIcon } from 'lucide-react';
import {
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  LayoutGrid,
  ListChecks,
  ShieldCheck,
  Smartphone,
} from 'lucide-react';
import { useLayoutEffect, useState } from 'react';
import { CartaoVidroHover3d } from './ui/CartaoVidroHover3d';
import { useCarrosselHorizontalLimitado } from '../hooks/useCarrosselHorizontalLimitado';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

const FLUXOS = [
  {
    titulo: 'Checklist com evidência',
    descricao: 'Cada item exige anexo antes de fechar: foto no local, print de sistema ou trecho de log.',
    acao: 'Abrir fluxo',
    Icone: ListChecks,
  },
  {
    titulo: 'Validação de padrões',
    descricao: 'Repetição de imagem, tempo incoerente ou duplicidade viram fila de revisão — o gestor decide.',
    acao: 'Abrir fluxo',
    Icone: ShieldCheck,
  },
  {
    titulo: 'Operação em campo',
    descricao: 'Mobile-first para capturar prova no chão de fábrica, loja ou obra sem depender de e-mail solto.',
    acao: 'Abrir fluxo',
    Icone: Smartphone,
  },
  {
    titulo: 'Auditoria interna',
    descricao: 'Histórico por tarefa com quem enviou, quando e qual arquivo — rastro único para compliance leve.',
    acao: 'Abrir fluxo',
    Icone: ClipboardList,
  },
] as const satisfies ReadonlyArray<{
  titulo: string;
  descricao: string;
  acao: string;
  Icone: LucideIcon;
}>;

function CelulaIconeFluxo({ Icone }: { Icone: LucideIcon }) {
  return (
    <div
      className="mb-4 flex size-11 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/[0.08] text-[var(--oh-yellow)]"
      aria-hidden
    >
      <Icone className="size-5" strokeWidth={1.75} />
    </div>
  );
}

function CartoesFluxo() {
  return (
    <>
      {FLUXOS.map((item) => {
        const Icone = item.Icone;
        return (
          <CartaoVidroHover3d
            key={item.titulo}
            className="flex min-h-[280px] w-[min(300px,calc(100vw-2.5rem))] shrink-0 flex-col rounded-2xl p-6 overflow-visible sm:w-[min(300px,calc(100vw-3.5rem))]"
          >
            <CelulaIconeFluxo Icone={Icone} />
            <h3 className="text-lg font-semibold text-[var(--oh-ink)]">{item.titulo}</h3>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-[var(--oh-ink-soft)]">{item.descricao}</p>
            <button
              type="button"
              className="mt-5 w-full shrink-0 cursor-pointer rounded-lg bg-[var(--oh-yellow)] py-3 text-center text-sm font-semibold text-[var(--oh-void)] transition-[filter] duration-200 hover:brightness-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--oh-yellow)]"
            >
              {item.acao}
            </button>
          </CartaoVidroHover3d>
        );
      })}
      <CartaoVidroHover3d className="flex min-h-[280px] w-[min(300px,calc(100vw-2.5rem))] shrink-0 flex-col justify-between overflow-visible rounded-2xl border border-dashed border-white/20 bg-white/[0.04] p-6 sm:w-[min(300px,calc(100vw-3.5rem))]">
        <div>
          <div
            className="mb-4 flex size-11 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/[0.06] text-[var(--oh-glow)]"
            aria-hidden
          >
            <LayoutGrid className="size-5" strokeWidth={1.75} />
          </div>
          <h3 className="text-lg font-semibold text-[var(--oh-ink)]">Ver todos os casos</h3>
          <p className="mt-2 text-sm text-[var(--oh-ink-soft)]">Roadmap público e exemplos de políticas de evidência.</p>
        </div>
        <a
          href="#faq"
          className="mt-5 inline-flex w-full shrink-0 cursor-pointer justify-center rounded-lg border border-[var(--oh-glow)]/35 py-3 text-sm font-semibold text-[var(--oh-ink)] transition-colors hover:border-[var(--oh-yellow)]/45 hover:bg-white/[0.05] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--oh-glow)]"
        >
          Abrir FAQ
        </a>
      </CartaoVidroHover3d>
    </>
  );
}

export function SecaoWorkflows() {
  const movimentoReduzido = usePrefersReducedMotion();
  const [passo, setPasso] = useState(296);

  const {
    viewportRef,
    trilhaRef,
    onPonteiroInicio,
    onPonteiroMovimento,
    onPonteiroFim,
    onPonteiroCancelar,
    moverPasso,
  } = useCarrosselHorizontalLimitado({
    animacaoCompleta: !movimentoReduzido,
    passoPx: passo,
  });

  useLayoutEffect(() => {
    const trilha = trilhaRef.current;
    const medir = () => {
      if (!trilha || trilha.children.length < 2) return;
      const primeiro = trilha.children[0].getBoundingClientRect();
      const segundo = trilha.children[1].getBoundingClientRect();
      setPasso(Math.max(200, Math.round(segundo.left - primeiro.left)));
    };
    medir();
    const ro = new ResizeObserver(medir);
    if (trilha) ro.observe(trilha);
    return () => ro.disconnect();
  }, []);

  return (
    <section
      id="fluxos"
      data-reveal
      className="scroll-mt-20 border-b border-white/10 bg-transparent px-4 py-14 sm:px-6 sm:py-16 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="text-2xl font-bold tracking-tight text-[var(--oh-ink)] sm:text-3xl">
            Comece com fluxos comprovados
          </h2>
          <div className="flex gap-2 self-start sm:self-auto">
            <button
              type="button"
              onClick={() => moverPasso(-1)}
              className="flex size-10 cursor-pointer items-center justify-center rounded-full border border-[var(--oh-glow)]/35 text-[var(--oh-ink)] transition-colors hover:border-[var(--oh-yellow)]/50 hover:bg-[var(--oh-yellow)] hover:text-[var(--oh-void)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--oh-yellow)]"
              aria-label="Anterior"
            >
              <ChevronLeft className="size-5" />
            </button>
            <button
              type="button"
              onClick={() => moverPasso(1)}
              className="flex size-10 cursor-pointer items-center justify-center rounded-full border border-[var(--oh-glow)]/35 text-[var(--oh-ink)] transition-colors hover:border-[var(--oh-yellow)]/50 hover:bg-[var(--oh-yellow)] hover:text-[var(--oh-void)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--oh-yellow)]"
              aria-label="Próximo"
            >
              <ChevronRight className="size-5" />
            </button>
          </div>
        </div>

        <p className="mb-5 text-center text-xs text-[var(--oh-ink-soft)] sm:text-left">
          Arraste horizontalmente — rolagem limitada ao conteúdo. Sem barra nos cartões.
        </p>

        <div
          ref={viewportRef}
          className="relative min-h-[min(340px,52vh)] cursor-grab touch-none select-none overflow-hidden rounded-2xl py-8 sm:min-h-[min(360px,48vh)] sm:py-10 active:cursor-grabbing"
          onPointerDown={onPonteiroInicio}
          onPointerMove={onPonteiroMovimento}
          onPointerUp={onPonteiroFim}
          onPointerCancel={onPonteiroCancelar}
          onPointerLeave={(e) => {
            if (e.buttons === 0) onPonteiroFim(e);
          }}
          style={{ touchAction: 'none' }}
        >
          <div ref={trilhaRef} className="flex w-max items-stretch gap-5 px-1 sm:gap-6 sm:px-2 will-change-transform">
            <CartoesFluxo />
          </div>
        </div>
      </div>
    </section>
  );
}
