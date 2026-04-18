import { Github, MessageSquare, Shield } from 'lucide-react';
import { CartaoVidroHover3d } from './ui/CartaoVidroHover3d';

export function SecaoEscuroStack() {
  return (
    <section data-reveal className="border-b border-white/10 bg-transparent px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-6xl gap-4 md:grid-cols-2 md:gap-5">
        <CartaoVidroHover3d
          variante="vidro-forte"
          className="flex min-h-[280px] flex-col justify-between rounded-3xl p-8 text-[var(--oh-ink)]"
        >
          <div>
            <p className="text-lg font-semibold text-[var(--oh-lime)]">Operação que ganha velocidade</p>
            <p className="mt-3 text-base leading-relaxed text-[var(--oh-ink-soft)]">
              Menos ida e volta por evidência faltando. Mais cartões fechados com registro útil para auditoria interna.
            </p>
          </div>
          <div className="mt-8 flex flex-wrap items-end justify-between gap-4">
            <a
              href="#cta"
              className="inline-flex cursor-pointer rounded-xl border border-[var(--oh-ink)]/25 px-4 py-2 text-sm font-semibold text-[var(--oh-ink)] transition-colors hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--oh-lime)]"
            >
              Ver planos
            </a>
            <div className="text-right">
              <p className="text-4xl font-bold tracking-tight text-[var(--oh-ink)]">100%</p>
              <p className="text-xs text-[var(--oh-ink-soft)]">rastro por entrega (meta de produto)</p>
            </div>
          </div>
        </CartaoVidroHover3d>

        <CartaoVidroHover3d
          variante="vidro-forte"
          className="flex min-h-[280px] flex-col justify-between rounded-3xl p-8 text-[var(--oh-ink)]"
        >
          <div>
            <p className="text-lg font-semibold text-[var(--oh-lime)]">Encaixa no seu stack</p>
            <p className="mt-3 text-base leading-relaxed text-[var(--oh-ink-soft)]">
              Webhooks, exportação CSV e integrações com chat corporativo estão no roadmap — desenhado como plataforma,
              não ilha.
            </p>
          </div>
          <div className="mt-8 flex flex-wrap justify-between gap-6 border-t border-white/10 pt-6">
            <div className="flex flex-col items-center gap-2 text-center">
              <Shield className="size-8 text-[var(--oh-ink)]" aria-hidden />
              <span className="oh-mono text-[10px] uppercase tracking-wider text-[var(--oh-ink-soft)]">SSO</span>
            </div>
            <div className="flex flex-col items-center gap-2 text-center">
              <MessageSquare className="size-8 text-[var(--oh-ink)]" aria-hidden />
              <span className="oh-mono text-[10px] uppercase tracking-wider text-[var(--oh-ink-soft)]">Slack</span>
            </div>
            <div className="flex flex-col items-center gap-2 text-center">
              <Github className="size-8 text-[var(--oh-ink)]" aria-hidden />
              <span className="oh-mono text-[10px] uppercase tracking-wider text-[var(--oh-ink-soft)]">API</span>
            </div>
          </div>
        </CartaoVidroHover3d>

        <CartaoVidroHover3d variante="vidro-forte" className="rounded-3xl p-8 text-[var(--oh-ink)] md:col-span-2">
          <p className="text-lg font-semibold text-[var(--oh-lime)]">Segurança e controle em primeiro lugar</p>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-[var(--oh-ink-soft)]">
            Permissões por quadro, segregação por organização e retenção configurável de arquivos. Mensagens de erro
            genéricas para o cliente; detalhe técnico só em log estruturado.
          </p>
          <a
            href="#faq"
            className="mt-5 inline-flex cursor-pointer text-sm font-semibold text-[var(--oh-lime)] underline decoration-[var(--oh-lime)]/40 underline-offset-4 hover:opacity-90"
          >
            Ler políticas no FAQ
          </a>
        </CartaoVidroHover3d>
      </div>
    </section>
  );
}
