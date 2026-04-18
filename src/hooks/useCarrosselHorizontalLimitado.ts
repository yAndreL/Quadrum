import { animate } from 'animejs';
import { useCallback, useLayoutEffect, useRef } from 'react';

type Opcoes = {
  animacaoCompleta: boolean;
  passoPx: number;
};

/**
 * Carrossel horizontal com início e fim: arrasto limitado ao conteúdo, snap por passo.
 */
export function useCarrosselHorizontalLimitado({ animacaoCompleta, passoPx }: Opcoes) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const trilhaRef = useRef<HTMLDivElement>(null);
  const translateRef = useRef(0);
  const minTranslateRef = useRef(0);
  const animacaoRef = useRef<ReturnType<typeof animate> | null>(null);

  const arrastoRef = useRef({
    ativo: false,
    idPonteiro: -1,
    xClienteInicio: 0,
    translateInicio: 0,
    xClientePrev: 0,
    instantePrev: 0,
    velocidade: 0,
  });

  const atualizarLimites = useCallback(() => {
    const vp = viewportRef.current;
    const trilha = trilhaRef.current;
    if (!vp || !trilha) return;
    minTranslateRef.current = Math.min(0, vp.clientWidth - trilha.scrollWidth);
  }, []);

  const aplicarTranslate = useCallback((valor: number) => {
    const min = minTranslateRef.current;
    const clamped = Math.max(min, Math.min(0, valor));
    translateRef.current = clamped;
    const trilha = trilhaRef.current;
    if (trilha) trilha.style.transform = `translate3d(${clamped}px,0,0)`;
  }, []);

  const cancelarAnimacao = useCallback(() => {
    const inst = animacaoRef.current;
    if (inst && typeof inst.revert === 'function') {
      inst.revert();
    }
    animacaoRef.current = null;
  }, []);

  useLayoutEffect(() => {
    atualizarLimites();
    aplicarTranslate(translateRef.current);
    const ro = new ResizeObserver(() => {
      atualizarLimites();
      aplicarTranslate(translateRef.current);
    });
    const vp = viewportRef.current;
    const trilha = trilhaRef.current;
    if (vp) ro.observe(vp);
    if (trilha) ro.observe(trilha);
    window.addEventListener('resize', atualizarLimites);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', atualizarLimites);
    };
  }, [aplicarTranslate, atualizarLimites]);

  const animarAte = useCallback(
    (destino: number) => {
      cancelarAnimacao();
      const min = minTranslateRef.current;
      const fim = Math.max(min, Math.min(0, destino));

      if (!animacaoCompleta) {
        aplicarTranslate(fim);
        return;
      }

      const inicio = translateRef.current;
      const estado = { tx: inicio };
      const trilha = trilhaRef.current;
      const inst = animate(estado, {
        tx: fim,
        duration: Math.min(520, 180 + Math.abs(fim - inicio) * 0.35),
        ease: 'out(3)',
        onUpdate: () => {
          if (trilha) trilha.style.transform = `translate3d(${estado.tx}px,0,0)`;
        },
      });
      animacaoRef.current = inst;
      void inst.then(() => {
        animacaoRef.current = null;
        aplicarTranslate(estado.tx);
      });
    },
    [animacaoCompleta, aplicarTranslate, cancelarAnimacao],
  );

  const onPonteiroInicio = useCallback(
    (evento: React.PointerEvent) => {
      if (evento.button !== 0) return;
      cancelarAnimacao();
      const vp = viewportRef.current;
      if (!vp) return;
      vp.setPointerCapture(evento.pointerId);
      atualizarLimites();
      const a = arrastoRef.current;
      a.ativo = true;
      a.idPonteiro = evento.pointerId;
      a.xClienteInicio = evento.clientX;
      a.translateInicio = translateRef.current;
      a.xClientePrev = evento.clientX;
      a.instantePrev = performance.now();
      a.velocidade = 0;
    },
    [atualizarLimites, cancelarAnimacao],
  );

  const onPonteiroMovimento = useCallback(
    (evento: React.PointerEvent) => {
      const a = arrastoRef.current;
      if (!a.ativo || evento.pointerId !== a.idPonteiro) return;
      const agora = performance.now();
      const dt = agora - a.instantePrev;
      if (dt > 0) {
        a.velocidade = (evento.clientX - a.xClientePrev) / dt;
      }
      a.xClientePrev = evento.clientX;
      a.instantePrev = agora;
      aplicarTranslate(a.translateInicio + (evento.clientX - a.xClienteInicio));
    },
    [aplicarTranslate],
  );

  const finalizarArrasto = useCallback(
    (evento: React.PointerEvent) => {
      const a = arrastoRef.current;
      if (!a.ativo || evento.pointerId !== a.idPonteiro) return;
      a.ativo = false;
      a.idPonteiro = -1;
      try {
        viewportRef.current?.releasePointerCapture(evento.pointerId);
      } catch {
        /* ignore */
      }

      atualizarLimites();
      const min = minTranslateRef.current;
      const passo = passoPx;
      if (!animacaoCompleta) {
        const alvo = Math.max(min, Math.min(0, -Math.round(-translateRef.current / passo) * passo));
        animarAte(alvo);
        return;
      }

      const vx = a.velocidade;
      const impulso = Math.max(-650, Math.min(650, vx * 420));
      const alvoInercial = translateRef.current + impulso;
      const alvo = Math.max(min, Math.min(0, -Math.round(-alvoInercial / passo) * passo));
      animarAte(alvo);
    },
    [animacaoCompleta, animarAte, atualizarLimites, passoPx],
  );

  const moverPasso = useCallback(
    (direcao: -1 | 1) => {
      cancelarAnimacao();
      atualizarLimites();
      const min = minTranslateRef.current;
      const alvo = Math.max(min, Math.min(0, translateRef.current - direcao * passoPx));
      animarAte(alvo);
    },
    [animarAte, atualizarLimites, cancelarAnimacao, passoPx],
  );

  return {
    viewportRef,
    trilhaRef,
    onPonteiroInicio,
    onPonteiroMovimento,
    onPonteiroFim: finalizarArrasto,
    onPonteiroCancelar: finalizarArrasto,
    moverPasso,
  };
}
