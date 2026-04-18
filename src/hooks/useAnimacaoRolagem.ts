import { animate } from 'animejs';
import { useEffect } from 'react';

type Opcoes = {
  ativo: boolean;
};

/**
 * Revela seções com [data-reveal] ao entrar na viewport (anime.js v4).
 * Quando inativo, mantém opacidade 1 sem animação.
 */
export function useAnimacaoRolagem({ ativo }: Opcoes): void {
  useEffect(() => {
    const elementos = document.querySelectorAll<HTMLElement>('[data-reveal]');
    if (!elementos.length) return;

    if (!ativo) {
      elementos.forEach((el) => {
        el.style.opacity = '1';
        el.style.transform = 'none';
      });
      return;
    }

    elementos.forEach((el) => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(18px)';
    });

    const observador = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((entrada) => {
          if (!entrada.isIntersecting) return;
          const alvo = entrada.target as HTMLElement;
          observador.unobserve(alvo);
          animate(alvo, {
            opacity: [0, 1],
            y: [18, 0],
            duration: 520,
            ease: 'out(3)',
          });
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    );

    elementos.forEach((el) => observador.observe(el));
    return () => observador.disconnect();
  }, [ativo]);
}
