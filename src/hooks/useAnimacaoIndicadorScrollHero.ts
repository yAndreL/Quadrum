import { animate } from 'animejs';
import { useLayoutEffect, type RefObject } from 'react';

type Opcoes = {
  alvoRef: RefObject<HTMLElement | null>;
  ativo: boolean;
};

/**
 * Flutuação vertical suave (ida e volta) no indicador “scroll” do hero — anime.js v4.
 * useLayoutEffect: inicia após o commit do DOM para o motor não perder o primeiro frame.
 */
export function useAnimacaoIndicadorScrollHero({ alvoRef, ativo }: Opcoes): void {
  useLayoutEffect(() => {
    const w_elemento = alvoRef.current;
    if (!w_elemento) return;

    if (!ativo) {
      w_elemento.style.transform = '';
      w_elemento.style.willChange = 'auto';
      return;
    }

    const w_animacao = animate(w_elemento, {
      y: [-3, 5],
      duration: 900,
      ease: 'inOutQuad',
      loop: true,
      alternate: true,
      autoplay: true,
    });

    return () => {
      w_animacao.revert();
      w_elemento.style.willChange = 'auto';
    };
  }, [ativo, alvoRef]);
}
