import { LayoutGrid, Link2, ShieldCheck } from 'lucide-react';
import { CartaoVidroHover3d } from './ui/CartaoVidroHover3d';

const ITENS = [
  {
    titulo: 'Evidência no mesmo lugar da tarefa',
    texto: 'Menos prints no WhatsApp: foto, captura ou log ficam vinculados ao cartão, com histórico.',
    Icone: LayoutGrid,
  },
  {
    titulo: 'Regras configuráveis',
    texto: 'Você define o que é “suspeito” para o seu contexto — o sistema só sinaliza fila de revisão.',
    Icone: ShieldCheck,
  },
  {
    titulo: 'Integra com o que você já usa',
    texto: 'Webhooks e exportações pensados para ERP, planilhas e fila de chamados (roadmap).',
    Icone: Link2,
  },
] as const;

export function SecaoPorQue() {
  return (
    <section
      id="por-que"
      data-reveal
      className="scroll-mt-20 border-b border-white/10 bg-transparent px-4 py-16 sm:px-6 lg:px-8"
    >
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-4">
          <h2 className="text-3xl font-bold leading-tight tracking-tight text-[var(--oh-ink)] sm:text-4xl">
            Por que times escolhem prova no fluxo
          </h2>
          <a
            href="#cta"
            className="mt-6 inline-flex cursor-pointer rounded-xl border border-[var(--oh-glow)]/35 px-5 py-2.5 text-sm font-semibold text-[var(--oh-ink)] transition-colors hover:border-[var(--oh-yellow)]/45 hover:bg-white/[0.05] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--oh-glow)]"
          >
            Começar grátis
          </a>
        </div>
        <div className="space-y-4 lg:col-span-7 lg:col-start-6">
          {ITENS.map(({ titulo, texto, Icone }) => (
            <CartaoVidroHover3d key={titulo} className="flex gap-4 rounded-xl p-5">
              <div className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-[var(--oh-yellow)] text-[var(--oh-void)]">
                <Icone className="size-5" aria-hidden />
              </div>
              <div>
                <p className="text-lg font-semibold text-[var(--oh-ink)]">{titulo}</p>
                <p className="mt-1 text-base leading-relaxed text-[var(--oh-ink-soft)]">{texto}</p>
              </div>
            </CartaoVidroHover3d>
          ))}
        </div>
      </div>
    </section>
  );
}
