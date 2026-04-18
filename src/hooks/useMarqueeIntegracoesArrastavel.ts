import { useCallback, useLayoutEffect, useRef } from 'react';
import type { PointerEvent as ReactPointerEvent } from 'react';

type Opcoes = {
  /** Duração de um ciclo completo (0 → –L) em segundos — alinhado ao CSS antigo (~85s) */
  duracaoLoopSegundos: number;
};

type EstadoInterno = {
  larguraLoop: number;
  translate: number;
  arrastando: boolean;
  idPonteiro: number;
  xClienteInicio: number;
  translateInicio: number;
  velocidadePxS: number;
};

/**
 * Faixa duplicada infinita: scroll horizontal contínuo + arrastar com ponteiro.
 * Ao soltar, o movimento automático retoma a partir da posição atual.
 */
export function useMarqueeIntegracoesArrastavel({ duracaoLoopSegundos }: Opcoes) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const faixaMedicaoRef = useRef<HTMLDivElement>(null);
  const trilhaRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef(0);
  const instanteAnteriorRef = useRef(0);
  const vivoRef = useRef(true);
  const estadoRef = useRef<EstadoInterno>({
    larguraLoop: 0,
    translate: 0,
    arrastando: false,
    idPonteiro: -1,
    xClienteInicio: 0,
    translateInicio: 0,
    velocidadePxS: 0,
  });

  const aplicarTranslate = useCallback(() => {
    const st = estadoRef.current;
    const L = st.larguraLoop;
    let t = st.translate;
    if (L > 0) {
      while (t <= -L) t += L;
      while (t > 0) t -= L;
    }
    st.translate = t;
    const el = trilhaRef.current;
    if (el) el.style.transform = `translate3d(${t}px,0,0)`;
  }, []);

  const pararLoop = useCallback(() => {
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
    }
  }, []);

  const medir = useCallback(() => {
    const st = estadoRef.current;
    const w = faixaMedicaoRef.current?.offsetWidth ?? 0;
    st.larguraLoop = w;
    st.velocidadePxS =
      w > 0 && duracaoLoopSegundos > 0 ? -w / duracaoLoopSegundos : 0;
  }, [duracaoLoopSegundos]);

  const tickRef = useRef<(agora: number) => void>(() => {});

  tickRef.current = (agora: number) => {
    if (!vivoRef.current) return;
    const st = estadoRef.current;
    if (!st.arrastando && st.larguraLoop > 0 && st.velocidadePxS !== 0) {
      const anterior = instanteAnteriorRef.current || agora;
      const dt = Math.min(0.12, Math.max(0, (agora - anterior) / 1000));
      instanteAnteriorRef.current = agora;
      if (dt > 0) {
        st.translate += st.velocidadePxS * dt;
        aplicarTranslate();
      }
    } else {
      instanteAnteriorRef.current = agora;
    }
    rafRef.current = requestAnimationFrame((t) => tickRef.current(t));
  };

  const iniciarLoop = useCallback(() => {
    pararLoop();
    instanteAnteriorRef.current = performance.now();
    rafRef.current = requestAnimationFrame((t) => tickRef.current(t));
  }, [pararLoop]);

  useLayoutEffect(() => {
    vivoRef.current = true;
    medir();
    const ro = new ResizeObserver(medir);
    const faixa = faixaMedicaoRef.current;
    if (faixa) ro.observe(faixa);
    window.addEventListener('resize', medir);
    iniciarLoop();
    return () => {
      vivoRef.current = false;
      ro.disconnect();
      window.removeEventListener('resize', medir);
      pararLoop();
    };
  }, [duracaoLoopSegundos, iniciarLoop, medir, pararLoop]);

  const onPonteiroInicio = useCallback(
    (evento: ReactPointerEvent<HTMLDivElement>) => {
      if (evento.button !== 0) return;
      pararLoop();
      const st = estadoRef.current;
      st.arrastando = true;
      const vp = viewportRef.current;
      if (!vp) return;
      vp.setPointerCapture(evento.pointerId);
      st.idPonteiro = evento.pointerId;
      st.xClienteInicio = evento.clientX;
      st.translateInicio = st.translate;
    },
    [pararLoop],
  );

  const onPonteiroMovimento = useCallback((evento: ReactPointerEvent<HTMLDivElement>) => {
    const st = estadoRef.current;
    if (!st.arrastando || evento.pointerId !== st.idPonteiro) return;
    st.translate = st.translateInicio + (evento.clientX - st.xClienteInicio);
    aplicarTranslate();
  }, [aplicarTranslate]);

  const onPonteiroFim = useCallback(
    (evento: ReactPointerEvent<HTMLDivElement>) => {
      const st = estadoRef.current;
      if (!st.arrastando || evento.pointerId !== st.idPonteiro) return;
      st.arrastando = false;
      st.idPonteiro = -1;
      try {
        viewportRef.current?.releasePointerCapture(evento.pointerId);
      } catch {
        /* ignore */
      }
      iniciarLoop();
    },
    [iniciarLoop],
  );

  return {
    viewportRef,
    faixaMedicaoRef,
    trilhaRef,
    onPonteiroInicio,
    onPonteiroMovimento,
    onPonteiroFim,
    onPonteiroCancelar: onPonteiroFim,
  };
}
