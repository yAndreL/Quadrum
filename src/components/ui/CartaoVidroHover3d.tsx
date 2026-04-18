import { useCallback, useRef, useState, type ReactNode } from 'react';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

const hot_inclinacaoMaximaGraus = 9;

export type VarianteVidroCartao = 'vidro' | 'vidro-forte';

type Props = {
  children: ReactNode;
  /** Classes extras no contêiner (layout, cantos, etc.) */
  className?: string;
  variante?: VarianteVidroCartao;
};

/**
 * Cartão com estilo de vidro existente + inclinação 3D só no hover (mouse “pesa” no plano).
 * Respeita prefers-reduced-motion. Borda/brilho suave ao passar o mouse.
 */
export function CartaoVidroHover3d({ children, className = '', variante = 'vidro' }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [hover, setHover] = useState(false);
  const movimentoReduzido = usePrefersReducedMotion();

  const fnc_atualizaInclinacao = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (movimentoReduzido) return;
      const w_el = ref.current;
      if (!w_el) return;
      const w_r = w_el.getBoundingClientRect();
      const w_cx = e.clientX - w_r.left;
      const w_cy = e.clientY - w_r.top;
      const w_tiltY = ((w_cx - w_r.width / 2) / (w_r.width / 2)) * hot_inclinacaoMaximaGraus;
      const w_tiltX = -((w_cy - w_r.height / 2) / (w_r.height / 2)) * hot_inclinacaoMaximaGraus;
      w_el.style.setProperty('--tilt-x', `${w_tiltX.toFixed(2)}deg`);
      w_el.style.setProperty('--tilt-y', `${w_tiltY.toFixed(2)}deg`);
    },
    [movimentoReduzido],
  );

  const fnc_resetInclinacao = useCallback(() => {
    const w_el = ref.current;
    if (!w_el) return;
    w_el.style.setProperty('--tilt-x', '0deg');
    w_el.style.setProperty('--tilt-y', '0deg');
    setHover(false);
  }, []);

  const w_base = variante === 'vidro-forte' ? 'oh-vidro-forte' : 'oh-vidro';

  return (
    <div
      ref={ref}
      className={`${w_base} oh-vidro-tilt ${hover ? 'oh-vidro-tilt--ativo' : ''} ${className}`.trim()}
      onMouseEnter={() => {
        if (!movimentoReduzido) setHover(true);
      }}
      onMouseMove={fnc_atualizaInclinacao}
      onMouseLeave={fnc_resetInclinacao}
    >
      {children}
    </div>
  );
}
