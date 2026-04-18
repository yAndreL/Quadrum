import { useEffect, useState } from 'react';

export function usePrefersReducedMotion(): boolean {
  const [reduzido, setReduzido] = useState(false);

  useEffect(() => {
    const midia = window.matchMedia('(prefers-reduced-motion: reduce)');
    const atualizar = () => setReduzido(midia.matches);
    atualizar();
    midia.addEventListener('change', atualizar);
    return () => midia.removeEventListener('change', atualizar);
  }, []);

  return reduzido;
}
