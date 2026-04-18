import { Github } from 'lucide-react';
import { CartaoVidroHover3d } from './ui/CartaoVidroHover3d';

export function Rodape() {
  const ano = new Date().getFullYear();
  return (
    <footer id="cta" className="relative overflow-hidden bg-transparent px-4 pb-20 pt-8 sm:px-6 lg:px-8">
      <CartaoVidroHover3d
        variante="vidro-forte"
        className="relative mx-auto max-w-3xl overflow-hidden rounded-2xl px-4 py-14 text-center sm:px-8 sm:py-16"
      >
        <div className="oh-ascii-grid pointer-events-none absolute inset-0 opacity-[0.1]" aria-hidden />

        <div className="relative z-10">
        <h2 className="text-balance text-3xl font-bold tracking-tight text-[var(--oh-ink)] sm:text-4xl">
          Qual o próximo passo — com evidência no fluxo e você no controle.
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-[var(--oh-ink-soft)]">
          Quadrum é um conceito de produto para times que precisam saber o próximo passo e comprovar execução sem virar
          burocracia impossível.
        </p>
        <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:justify-center">
          <a
            href="mailto:contato@quadrum.exemplo"
            className="inline-flex cursor-pointer items-center justify-center rounded-xl bg-[var(--oh-yellow)] px-8 py-3.5 text-sm font-semibold text-[var(--oh-void)] transition-colors hover:brightness-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--oh-yellow)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--oh-cream)]"
          >
            Agendar conversa
          </a>
          <a
            href="#produto"
            className="inline-flex cursor-pointer items-center justify-center rounded-xl border border-[var(--oh-glow)]/35 bg-transparent px-8 py-3.5 text-sm font-semibold text-[var(--oh-ink)] transition-colors hover:border-[var(--oh-yellow)]/50 hover:bg-white/[0.05] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--oh-glow)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--oh-cream)]"
          >
            Ver produto
          </a>
        </div>

        <div className="mt-10 flex flex-wrap justify-center gap-6">
          <a
            href="https://github.com"
            target="_blank"
            rel="noreferrer"
            className="text-[var(--oh-ink)] opacity-80 transition-opacity hover:opacity-100"
            aria-label="GitHub"
          >
            <Github className="size-7" />
          </a>
        </div>

        <nav
          className="mt-10 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm font-medium text-[var(--oh-ink)]"
          aria-label="Rodapé"
        >
          <a href="#topo" className="cursor-pointer hover:opacity-70">
            Início
          </a>
          <a href="#fluxos" className="cursor-pointer hover:opacity-70">
            Fluxos
          </a>
          <a href="#por-que" className="cursor-pointer hover:opacity-70">
            Por que usar
          </a>
          <a href="#faq" className="cursor-pointer hover:opacity-70">
            FAQ
          </a>
        </nav>

        <p className="oh-mono mt-8 text-xs text-[var(--oh-ink-soft)]">
          © {ano} Quadrum — landing de demonstração. Layout inspirado em{' '}
          <a href="https://openhands.dev/" className="underline decoration-[var(--oh-ink)]/30 underline-offset-2">
            OpenHands
          </a>
          . Sem afiliação.
        </p>
        <a
          href="#"
          className="oh-mono mt-2 inline-block text-xs text-[var(--oh-ink)] underline decoration-[var(--oh-ink)]/30"
        >
          Política de privacidade
        </a>
        </div>
      </CartaoVidroHover3d>
    </footer>
  );
}
