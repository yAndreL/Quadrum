import { animate } from 'animejs';
import { useCallback, useLayoutEffect, useRef } from 'react';

type Opcoes = {
  /** false quando prefers-reduced-motion — só seta posição, sem inércia longa */
  animacaoCompleta: boolean;
  /** Distância para setas e snap após soltar (largura do item + gap) */
  passoPx: number;
};

/**
 * Carrossel horizontal infinito: duas faixas idênticas, translateX com wrap.
 * Arrasto via pointer events; soltar usa anime.js para snap/inércia leve.
 */
export function useCarrosselInfinitoArrastavel({ animacaoCompleta, passoPx }: Opcoes) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const faixaMedicaoRef = useRef<HTMLDivElement>(null);
  const trilhaRef = useRef<HTMLDivElement>(null);
  const larguraLoopRef = useRef(0);
  const translateRef = useRef(0);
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

  const aplicarTranslate = useCallback((valor: number) => {
    const largo = larguraLoopRef.current;
    if (largo <= 0) return;
    let t = valor;
    while (t <= -largo) t += largo;
    while (t > 0) t -= largo;
    translateRef.current = t;
    const trilha = trilhaRef.current;
    if (trilha) trilha.style.transform = `translate3d(${t}px,0,0)`;
  }, []);

  const cancelarAnimacao = useCallback(() => {
    const inst = animacaoRef.current;
    if (inst && typeof inst.revert === 'function') {
      inst.revert();
    }
    animacaoRef.current = null;
  }, []);

  const medir = useCallback(() => {
    const faixa = faixaMedicaoRef.current;
    larguraLoopRef.current = faixa ? faixa.offsetWidth : 0;
  }, []);

  useLayoutEffect(() => {
    medir();
    const ro = new ResizeObserver(medir);
    const vp = viewportRef.current;
    if (vp) ro.observe(vp);
    window.addEventListener('resize', medir);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', medir);
    };
  }, [medir]);

  const animarAte = useCallback(
    (destino: number) => {
      cancelarAnimacao();
      const largo = larguraLoopRef.current;
      if (largo <= 0) return;

      let fim = destino;
      while (fim <= -largo) fim += largo;
      while (fim > 0) fim -= largo;

      if (!animacaoCompleta) {
        aplicarTranslate(fim);
        return;
      }

      const inicio = translateRef.current;
      let delta = fim - inicio;
      const meio = largo / 2;
      if (delta > meio) delta -= largo;
      if (delta < -meio) delta += largo;

      const estado = { tx: inicio };
      const trilha = trilhaRef.current;
      const inst = animate(estado, {
        tx: inicio + delta,
        duration: Math.min(520, 180 + Math.abs(delta) * 0.35),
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
      const a = arrastoRef.current;
      a.ativo = true;
      a.idPonteiro = evento.pointerId;
      a.xClienteInicio = evento.clientX;
      a.translateInicio = translateRef.current;
      a.xClientePrev = evento.clientX;
      a.instantePrev = performance.now();
      a.velocidade = 0;
    },
    [cancelarAnimacao],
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

      if (!animacaoCompleta) {
        const passo = passoPx;
        const alvo = -Math.round(-translateRef.current / passo) * passo;
        animarAte(alvo);
        return;
      }

      const vx = a.velocidade;
      const impulso = Math.max(-650, Math.min(650, vx * 420));
      const alvoInercial = translateRef.current + impulso;
      const passo = passoPx;
      const alvo = -Math.round(-alvoInercial / passo) * passo;
      animarAte(alvo);
    },
    [animacaoCompleta, animarAte, passoPx],
  );

  const moverPasso = useCallback(
    (direcao: -1 | 1) => {
      cancelarAnimacao();
      animarAte(translateRef.current - direcao * passoPx);
    },
    [animarAte, cancelarAnimacao, passoPx],
  );

  return {
    viewportRef,
    faixaMedicaoRef,
    trilhaRef,
    onPonteiroInicio,
    onPonteiroMovimento,
    onPonteiroFim: finalizarArrasto,
    onPonteiroCancelar: finalizarArrasto,
    moverPasso,
  };
}
