import { useRef } from 'react';
import { useGradeAsciiComRastroApagamento } from '../hooks/useGradeAsciiComRastroApagamento';

type Props = {
  /** Quando false, o padrão ASCII fica estático; o rastro de apagar continua funcionando. */
  animacaoDeFundoAtiva: boolean;
};

/**
 * Grade ASCII interativa (rastro de apagar) — port do embed OpenHands.
 */
export function FundoTexturaHero({ animacaoDeFundoAtiva }: Props) {
  const hostRef = useRef<HTMLDivElement>(null);
  const preRef = useRef<HTMLPreElement>(null);

  useGradeAsciiComRastroApagamento({
    hostRef,
    preRef,
    animacaoDeFundoAtiva,
    textoLinha: '    QUADRUM @@@    ',
  });

  return (
    <div
      ref={hostRef}
      className="pointer-events-none absolute inset-0 overflow-hidden"
      aria-hidden
    >
      <pre
        ref={preRef}
        className="ascii-pre-hero absolute inset-0 m-0 overflow-hidden bg-transparent p-0 font-mono text-[0.65rem] leading-[0.65rem] tracking-wide text-[var(--oh-ink)] opacity-[0.12] sm:text-[0.72rem] sm:leading-[0.72rem]"
        style={{
          whiteSpace: 'pre',
          userSelect: 'none',
          pointerEvents: 'auto',
        }}
      />
    </div>
  );
}
