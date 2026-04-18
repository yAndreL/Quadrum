import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useEffect, useState } from 'react';
import { CartaoVidroHover3d } from './ui/CartaoVidroHover3d';

const DEPOIMENTOS = [
  {
    texto:
      '“Antes era um festival de prints no grupo. Hoje a discussão é só quando o sistema pede revisão — e temos o anexo no mesmo ID da tarefa.”',
    nome: 'Marina Alves',
    cargo: 'Head de Operações · varejo regional',
  },
  {
    texto:
      '“Não substitui auditor humana, mas cortou metade do tempo que eu gastava perguntando ‘cadê a foto?’ para cada loja.”',
    nome: 'Ricardo Mota',
    cargo: 'Gerente de campo · franquia',
  },
  {
    texto:
      '“A gente usa janela de tempo simples. Já pegou duplicação de imagem duas vezes — abriu conversa difícil, mas necessária.”',
    nome: 'Paula Neri',
    cargo: 'Coordenação de compliance leve · serviços',
  },
] as const;

const INTERVALO_MS = 8000;

export function SecaoDepoimentos() {
  const [indice, setIndice] = useState(0);
  const total = DEPOIMENTOS.length;

  useEffect(() => {
    const id = window.setInterval(() => {
      setIndice((i) => (i + 1) % total);
    }, INTERVALO_MS);
    return () => window.clearInterval(id);
  }, [total]);

  return (
    <section
      data-reveal
      className="relative border-b border-white/10 bg-transparent py-16"
      aria-live="polite"
    >
      <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6">
        <CartaoVidroHover3d variante="vidro-forte" className="relative overflow-hidden rounded-2xl px-4 py-12 sm:px-10 sm:py-14">
          <div className="oh-ascii-grid pointer-events-none absolute inset-0 opacity-[0.12]" aria-hidden />
          <div className="relative z-10">
        {DEPOIMENTOS.map((d, i) => (
          <blockquote
            key={d.texto}
            className={`transition-opacity duration-500 ${i === indice ? 'block opacity-100' : 'hidden opacity-0'}`}
          >
            <p className="text-xl font-semibold leading-snug text-[var(--oh-ink)] sm:text-2xl md:text-[1.65rem] md:leading-tight">
              {d.texto}
            </p>
            <footer className="mt-8 flex flex-wrap items-center justify-center gap-3 text-sm">
              <span className="flex size-11 items-center justify-center rounded-full bg-[var(--oh-dark)] text-xs font-bold text-[var(--oh-ink)]">
                {d.nome
                  .split(' ')
                  .map((p) => p[0])
                  .join('')}
              </span>
              <div className="text-left">
                <cite className="font-semibold not-italic text-[var(--oh-ink)]">{d.nome},</cite>
                <p className="text-[var(--oh-ink-soft)]">{d.cargo}</p>
              </div>
            </footer>
          </blockquote>
        ))}

        <div className="mt-10 flex items-center justify-between gap-4 px-2">
          <p className="oh-mono text-xs text-[var(--oh-ink-soft)]">
            {String(indice + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
          </p>
          <div className="flex gap-2">
            <button
              type="button"
              className="flex size-10 cursor-pointer items-center justify-center rounded-full border border-[var(--oh-glow)]/35 text-[var(--oh-ink)] transition-colors hover:border-[var(--oh-yellow)]/50 hover:bg-[var(--oh-yellow)] hover:text-[var(--oh-void)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--oh-yellow)]"
              aria-label="Depoimento anterior"
              onClick={() => setIndice((i) => (i - 1 + total) % total)}
            >
              <ChevronLeft className="size-5" />
            </button>
            <button
              type="button"
              className="flex size-10 cursor-pointer items-center justify-center rounded-full border border-[var(--oh-glow)]/35 text-[var(--oh-ink)] transition-colors hover:border-[var(--oh-yellow)]/50 hover:bg-[var(--oh-yellow)] hover:text-[var(--oh-void)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--oh-yellow)]"
              aria-label="Próximo depoimento"
              onClick={() => setIndice((i) => (i + 1) % total)}
            >
              <ChevronRight className="size-5" />
            </button>
          </div>
        </div>
          </div>
        </CartaoVidroHover3d>
      </div>
    </section>
  );
}
