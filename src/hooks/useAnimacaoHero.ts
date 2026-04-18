import { animate, stagger } from 'animejs';
import { useEffect, type RefObject } from 'react';

type Opcoes = {
  containerRef: RefObject<HTMLElement | null>;
  ativo: boolean;
};

export function useAnimacaoHero({ containerRef, ativo }: Opcoes): void {
  useEffect(() => {
    const raiz = containerRef.current;
    if (!raiz || !ativo) {
      if (raiz && !ativo) {
        raiz.querySelectorAll<HTMLElement>('.hero-anim').forEach((el) => {
          el.style.opacity = '1';
          el.style.transform = 'none';
        });
      }
      return;
    }

    const alvos = raiz.querySelectorAll<HTMLElement>('.hero-anim');
    if (!alvos.length) return;

    animate(alvos, {
      opacity: [0, 1],
      y: [16, 0],
      duration: 560,
      ease: 'out(3)',
      delay: stagger(75, { start: 40 }),
    });
  }, [ativo, containerRef]);
}
