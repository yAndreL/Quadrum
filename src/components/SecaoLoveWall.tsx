import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useLayoutEffect, useState } from 'react';
import { CartaoVidroHover3d } from './ui/CartaoVidroHover3d';
import { useCarrosselHorizontalLimitado } from '../hooks/useCarrosselHorizontalLimitado';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

const DEPOIMENTOS = [
  {
    nome: 'Heloísa Prado',
    papel: 'COO · rede de serviços',
    texto:
      'Finalmente paramos de brigar sobre “cadê a foto”. O time de campo entendeu o fluxo em um dia — o amarelo dos botões ajuda a achar o CTA.',
  },
  {
    nome: 'Otávio Brandt',
    papel: '@otaviob_dev',
    texto: 'Gosto porque não vende IA mágica. É evidência + fila de revisão. É o que dá para defender em comitê.',
  },
  {
    nome: 'Camila Duarte',
    papel: 'Operações · logística',
    texto: 'Duplicidade de imagem pegou um caso real. Desconfortável, mas melhor que descobrir no Excel da vida.',
  },
  {
    nome: 'Edu Lacerda',
    papel: 'Tech lead',
    texto: 'Se a API ficar como o desenho do site da OpenHands deu ideia: webhooks claros e docs legíveis. Esperando o beta.',
  },
  {
    nome: 'Fernanda Góes',
    papel: 'PM · SaaS B2B',
    texto:
      'Roadmap claro e linguagem sem hype — onboarding do time ficou mais curto porque a interface já deixa explícito o próximo passo.',
  },
  {
    nome: 'Lucas Amaral',
    papel: 'SRE · infraestrutura',
    texto:
      'Export com assinatura e trilha por tarefa ajudam no auditor interno. Quando tiver webhook com retry idempotente, fecha o ciclo.',
  },
] as const;

function fnc_iniciaisDepoimento(w_nome: string): string {
  return w_nome
    .split(' ')
    .slice(0, 2)
    .map((p) => p[0])
    .join('');
}

function CartaoDepoimento({ item }: { item: (typeof DEPOIMENTOS)[number] }) {
  return (
    <CartaoVidroHover3d className="flex w-[min(300px,calc(100vw-2rem))] shrink-0 flex-col rounded-2xl p-6 text-left">
      <div className="flex items-start gap-3">
        <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-[var(--oh-dark)] text-xs font-bold text-[var(--oh-ink)]">
          {fnc_iniciaisDepoimento(item.nome)}
        </span>
        <div>
          <p className="font-semibold text-[var(--oh-ink)]">{item.nome}</p>
          <p className="text-sm text-[var(--oh-ink-soft)]">{item.papel}</p>
        </div>
      </div>
      <p className="mt-4 text-sm leading-relaxed text-[var(--oh-ink)]/90">{item.texto}</p>
    </CartaoVidroHover3d>
  );
}

function GradeDepoimentos() {
  return (
    <div className="mx-auto mt-12 grid max-w-6xl grid-cols-3 gap-4">
      {DEPOIMENTOS.map((d) => (
        <CartaoVidroHover3d key={`g-${d.nome}`} className="flex flex-col rounded-2xl p-6 text-left">
          <div className="flex items-start gap-3">
            <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-[var(--oh-dark)] text-xs font-bold text-[var(--oh-ink)]">
              {fnc_iniciaisDepoimento(d.nome)}
            </span>
            <div>
              <p className="font-semibold text-[var(--oh-ink)]">{d.nome}</p>
              <p className="text-sm text-[var(--oh-ink-soft)]">{d.papel}</p>
            </div>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-[var(--oh-ink)]/90">{d.texto}</p>
        </CartaoVidroHover3d>
      ))}
    </div>
  );
}

function CarrosselDepoimentos() {
  const movimentoReduzido = usePrefersReducedMotion();
  const [passo, setPasso] = useState(312);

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
      setPasso(Math.max(220, Math.round(segundo.left - primeiro.left)));
    };
    medir();
    const ro = new ResizeObserver(medir);
    if (trilha) ro.observe(trilha);
    return () => ro.disconnect();
  }, []);

  return (
    <div className="mx-auto mt-12 max-w-6xl">
      <div className="mb-3 flex items-center justify-end gap-2">
        <button
          type="button"
          onClick={() => moverPasso(-1)}
          className="flex size-10 cursor-pointer items-center justify-center rounded-full border border-[var(--oh-glow)]/35 text-[var(--oh-ink)] transition-colors hover:border-[var(--oh-yellow)]/50 hover:bg-[var(--oh-yellow)] hover:text-[var(--oh-void)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--oh-yellow)]"
          aria-label="Depoimentos anteriores"
        >
          <ChevronLeft className="size-5" />
        </button>
        <button
          type="button"
          onClick={() => moverPasso(1)}
          className="flex size-10 cursor-pointer items-center justify-center rounded-full border border-[var(--oh-glow)]/35 text-[var(--oh-ink)] transition-colors hover:border-[var(--oh-yellow)]/50 hover:bg-[var(--oh-yellow)] hover:text-[var(--oh-void)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--oh-yellow)]"
          aria-label="Próximos depoimentos"
        >
          <ChevronRight className="size-5" />
        </button>
      </div>

      <p className="mb-2 text-center text-xs text-[var(--oh-ink-soft)]">
        Arraste horizontalmente — solte para encaixar no cartão.
      </p>

      <div
        ref={viewportRef}
        role="region"
        aria-label="Depoimentos em carrossel"
        className="relative cursor-grab touch-none select-none overflow-hidden rounded-xl py-3 active:cursor-grabbing"
        onPointerDown={onPonteiroInicio}
        onPointerMove={onPonteiroMovimento}
        onPointerUp={onPonteiroFim}
        onPointerCancel={onPonteiroCancelar}
        onPointerLeave={(e) => {
          if (e.buttons === 0) onPonteiroFim(e);
        }}
        style={{ touchAction: 'none' }}
      >
        <div ref={trilhaRef} className="flex w-max gap-4 px-0.5 will-change-transform">
          {DEPOIMENTOS.map((d) => (
            <CartaoDepoimento key={`c-${d.nome}`} item={d} />
          ))}
        </div>
      </div>
    </div>
  );
}

export function SecaoLoveWall() {
  const [w_gradeLarga, setWGradeLarga] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(min-width: 1024px)').matches : false,
  );

  useLayoutEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const atualizar = () => setWGradeLarga(mq.matches);
    atualizar();
    mq.addEventListener('change', atualizar);
    return () => mq.removeEventListener('change', atualizar);
  }, []);

  return (
    <section data-reveal className="border-b border-white/10 bg-transparent px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl text-center">
        <h2 className="text-3xl font-bold tracking-tight text-[var(--oh-ink)] sm:text-4xl">Quem opera, curte</h2>
        <p className="mx-auto mt-3 max-w-xl text-base text-[var(--oh-ink-soft)]">
          Depoimentos fictícios para a landing — substitua por clientes reais quando tiver autorização.
        </p>
      </div>

      {w_gradeLarga ? <GradeDepoimentos /> : <CarrosselDepoimentos />}
    </section>
  );
}
