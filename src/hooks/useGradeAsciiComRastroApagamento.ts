import type { RefObject } from 'react';
import { useEffect, useRef } from 'react';

/** Parâmetros equivalentes ao CFG do embed OpenHands (Pixely Erase Trail). */
export type OpcoesGradeAscii = {
  hostRef: RefObject<HTMLElement | null>;
  preRef: RefObject<HTMLPreElement | null>;
  /** Quando false, congela o tempo do padrão (menos CPU) e mantém só o rastro de apagar. */
  animacaoDeFundoAtiva: boolean;
  /** Texto exibido nas “faixas” do padrão (caracteres repetidos). */
  textoLinha?: string;
};

type Ponto2D = { x: number; y: number };

const CFG_BASE = {
  angleDeg: 0,
  frequency: 11,
  contrast: 0.35,
  edgeWidth: 0.04,
  gapLevel: 0.3,
  driftX: 0,
  driftY: -0.018,
  warpAmp: 0.42,
  warpScale: 1.4,
  warpSpeed: 0.001,
  bandJitter: { enabled: true, amp: 0.2, scale: 0.85, speed: 0.05 },
  randomSet: Array.from(' .,:;*+![]{}<>-~'),
  lineSet: Array.from('    QUADRUM @@@    '),
  gapSet: Array.from('@'),
  randomChangeHz: 1.5,
  lineThreshold: 0,
  gapThreshold: 1,
  gapFan: { enabled: true, strength: 0.5 },
  streaks: {
    enabled: true,
    count: 3,
    char: ' ',
    randomDirection: true,
    useDriftDirection: true,
    angleJitterDeg: 75,
    widthMin: 0.008,
    widthMax: 0.028,
    lengthMin: 0.22,
    lengthMax: 0.7,
    speedMin: 0.12,
    speedMax: 0.3,
    startMargin: 0.18,
  },
  gapClouds: { enabled: true, density: 0.08, scale: 1.6, speed: 0.03, octaves: 3, hardness: 0.85 },
  erase: { enabled: true, radiusCells: 12, durationSec: 0.9, jitter: 0.35, hardness: 0.6 },
  fpsCap: 30,
};

function seedPerm(): Uint8Array {
  const P = new Uint8Array(512);
  const base = new Uint8Array(256);
  for (let i = 0; i < 256; i++) base[i] = i;
  let s = 1234567;
  const rnd = () => ((s = (s * 1664525 + 1013904223) >>> 0) / 0xffffffff);
  for (let i = 255; i > 0; i--) {
    const j = (rnd() * (i + 1)) | 0;
    const tmp = base[i];
    base[i] = base[j];
    base[j] = tmp;
  }
  for (let i = 0; i < 512; i++) P[i] = base[i & 255];
  return P;
}

function montarGradientes(): Ponto2D[] {
  const G: Ponto2D[] = [];
  for (let i = 0; i < 256; i++) {
    const a = (i / 256) * Math.PI * 2;
    G[i] = { x: Math.cos(a), y: Math.sin(a) };
  }
  return G;
}

const P = seedPerm();
const G = montarGradientes();

const clamp = (v: number, a: number, b: number) => (v < a ? a : v > b ? b : v);
const fade = (t: number) => t * t * t * (t * (t * 6 - 15) + 10);

function grad(ix: number, iy: number, x: number, y: number): number {
  const X = ix & 255;
  const Y = iy & 255;
  const g = G[P[X + P[Y]]];
  return g.x * (x - ix) + g.y * (y - iy);
}

function perlin(x: number, y: number): number {
  const x0 = Math.floor(x);
  const y0 = Math.floor(y);
  const x1 = x0 + 1;
  const y1 = y0 + 1;
  const sx = fade(x - x0);
  const sy = fade(y - y0);
  const n00 = grad(x0, y0, x, y);
  const n10 = grad(x1, y0, x, y);
  const n01 = grad(x0, y1, x, y);
  const n11 = grad(x1, y1, x, y);
  const ix0 = n00 + sx * (n10 - n00);
  const ix1 = n01 + sx * (n11 - n01);
  return ix0 + sy * (ix1 - ix0);
}

function fbm(x: number, y: number, oct: number, gain: number, lac: number): number {
  let v = 0;
  let amp = 1;
  let f = 1;
  let norm = 0;
  for (let i = 0; i < oct; i++) {
    v += amp * perlin(x * f, y * f);
    norm += amp;
    amp *= gain;
    f *= lac;
  }
  return v / (norm || 1);
}

function hash32(n: number): number {
  let x = (n >>> 0) + 0x9e3779b9;
  x ^= x >>> 16;
  x = Math.imul(x, 0x85ebca6b);
  x ^= x >>> 13;
  x = Math.imul(x, 0xc2b2ae35);
  x ^= x >>> 16;
  return x >>> 0;
}

function hash3(x: number, y: number, z: number): number {
  let h = 2166136261;
  h ^= x | 0;
  h = Math.imul(h, 16777619);
  h ^= y | 0;
  h = Math.imul(h, 16777619);
  h ^= z | 0;
  h = Math.imul(h, 16777619);
  return h >>> 0;
}

const pickFrom = (arr: string[], h: number) => arr[h % arr.length];

type Streak = {
  dirx: number;
  diry: number;
  nrmx: number;
  nrmy: number;
  p0: number;
  width: number;
  length: number;
  speed: number;
  headStart: number;
  bornAt: number;
};

type EstadoMotor = {
  CFG: typeof CFG_BASE & { lineSet: string[] };
  cols: number;
  rows: number;
  sShort: number;
  t0: number;
  lastFrame: number;
  lastT: number;
  cellW: number;
  cellH: number;
  eraseBuf: Float32Array;
  ST: { list: Streak[] };
};

/**
 * Grade ASCII animada com “apagador” sob o cursor (port do script OpenHands / Webflow embed).
 */
export function useGradeAsciiComRastroApagamento({
  hostRef,
  preRef,
  animacaoDeFundoAtiva,
  textoLinha = '    QUADRUM @@@    ',
}: OpcoesGradeAscii): void {
  const estadoRef = useRef<EstadoMotor | null>(null);
  const rafRef = useRef(0);
  const roRef = useRef<ResizeObserver | null>(null);

  useEffect(() => {
    const hostEl = hostRef.current;
    const preEl = preRef.current;
    if (!hostEl || !preEl) return;
    const root: HTMLElement = hostEl;
    const asciiPre: HTMLPreElement = preEl;

    let cancelado = false;

    const CFG = {
      ...CFG_BASE,
      lineSet: Array.from(textoLinha),
    };

    const randRange = (a: number, b: number) => a + Math.random() * (b - a);

    function makeDir(): { dx: number; dy: number; nx: number; ny: number } {
      let dx = CFG.driftX || 0.0001;
      let dy = CFG.driftY || 0;
      if (CFG.streaks.enabled && CFG.streaks.randomDirection) {
        let baseAngle = CFG.streaks.useDriftDirection ? Math.atan2(dy, dx) : 0;
        baseAngle += randRange(-1, 1) * (CFG.streaks.angleJitterDeg * Math.PI) / 180;
        dx = Math.cos(baseAngle);
        dy = Math.sin(baseAngle);
      }
      const len = Math.hypot(dx, dy) || 1;
      dx /= len;
      dy /= len;
      return { dx, dy, nx: -dy, ny: dx };
    }

    function makeStreak(t: number): Streak {
      const s = CFG.streaks;
      const m = s.startMargin;
      const D = makeDir();
      return {
        dirx: D.dx,
        diry: D.dy,
        nrmx: D.nx,
        nrmy: D.ny,
        p0: randRange(-m, 1 + m),
        width: randRange(s.widthMin, s.widthMax),
        length: randRange(s.lengthMin, s.lengthMax),
        speed: randRange(s.speedMin, s.speedMax),
        headStart: -(randRange(s.lengthMin, s.lengthMax) + m),
        bornAt: t,
      };
    }

    function resetStreak(list: Streak[], i: number, t: number) {
      list[i] = makeStreak(t);
    }

    function initStreaks(t: number, list: Streak[]) {
      list.length = 0;
      if (!CFG.streaks.enabled || CFG.streaks.count <= 0) return;
      for (let i = 0; i < CFG.streaks.count; i++) list.push(makeStreak(t));
    }

    function measureCell(): { cw: number; lh: number } {
      const probe = document.createElement('span');
      probe.textContent = 'M'.repeat(200);
      probe.style.position = 'absolute';
      probe.style.left = '-9999px';
      probe.style.top = '-9999px';
      probe.style.whiteSpace = 'pre';
      probe.style.pointerEvents = 'none';
      probe.style.visibility = 'hidden';
      const cs = getComputedStyle(asciiPre);
      probe.style.font = cs.font;
      probe.style.letterSpacing = cs.letterSpacing;
      root.appendChild(probe);
      const totalW = probe.getBoundingClientRect().width;
      root.removeChild(probe);
      const cw = totalW / 200 || 8;
      const lh = parseFloat(cs.lineHeight) || 14;
      return { cw, lh: lh || 14 };
    }

    const SAFE_CHAR_PAD_X = 0.15;
    const SAFE_CHAR_PAD_Y = 0.05;

    const estado: EstadoMotor = {
      CFG,
      cols: 0,
      rows: 0,
      sShort: 1,
      t0: performance.now(),
      lastFrame: 0,
      lastT: 0,
      cellW: 8,
      cellH: 14,
      eraseBuf: new Float32Array(1),
      ST: { list: [] },
    };
    estadoRef.current = estado;

    function computeGrid() {
      const m = measureCell();
      estado.cellW = m.cw;
      estado.cellH = m.lh;
      const rect = root.getBoundingClientRect();
      const c = Math.max(1, Math.floor(rect.width / estado.cellW - SAFE_CHAR_PAD_X));
      const r = Math.max(1, Math.floor(rect.height / estado.cellH - SAFE_CHAR_PAD_Y));
      if (c === estado.cols && r === estado.rows) return;
      estado.cols = c;
      estado.rows = r;
      estado.sShort = c < r ? c : r;
      estado.eraseBuf = new Float32Array(c * r);
    }

    function inAnyStreak(u: number, v: number, t: number): boolean {
      if (!CFG.streaks.enabled || CFG.streaks.count <= 0) return false;
      const sm = CFG.streaks.startMargin;
      const list = estado.ST.list;
      for (let i = 0; i < list.length; i++) {
        const st = list[i];
        const sCoord = u * st.dirx + v * st.diry;
        const pCoord = u * st.nrmx + v * st.nrmy;
        const head = st.headStart + st.speed * t;
        const tail = head - st.length;
        if (head > 1 + sm) {
          resetStreak(list, i, t);
          continue;
        }
        if (Math.abs(pCoord - st.p0) <= st.width * 0.5 && sCoord >= tail && sCoord <= head) return true;
      }
      return false;
    }

    function inGapCloud(u: number, v: number, t: number): boolean {
      if (!CFG.gapClouds.enabled) return false;
      const c = CFG.gapClouds;
      const n = fbm(u * c.scale + t * c.speed + 11.3, v * c.scale - t * c.speed - 7.9, c.octaves, 0.55, 2);
      const hardened = Math.pow(n, c.hardness);
      const threshold = 1 - c.density;
      const cellJit = ((hash3((u * 9999) | 0, (v * 9999) | 0, Math.floor(t)) % 997) / 997) * 0.02;
      return hardened + cellJit > threshold;
    }

    function applyErase(cx: number, cy: number) {
      if (!CFG.erase.enabled) return;
      const R = CFG.erase.radiusCells | 0;
      const dur = CFG.erase.durationSec;
      const hard = clamp(CFG.erase.hardness, 0, 1);
      const jit = clamp(CFG.erase.jitter, 0, 1);
      const r2 = R * R;
      const x0 = Math.max(0, cx - R);
      const x1 = Math.min(estado.cols - 1, cx + R);
      const y0 = Math.max(0, cy - R);
      const y1 = Math.min(estado.rows - 1, cy + R);
      for (let y = y0; y <= y1; y++) {
        for (let x = x0; x <= x1; x++) {
          const dx = x - cx;
          const dy = y - cy;
          const d2 = dx * dx + dy * dy;
          if (d2 > r2) continue;
          const d = Math.sqrt(d2) / R;
          const falloff = Math.pow(1 - d, hard * 3 + 0.01);
          const h = (hash3(x * 131 + y * 911, y * 521 + x * 173, cx * 7 + cy * 13) % 1000) / 1000;
          const accept = h < falloff * (1 - jit) + (falloff > 0.5 ? jit * 0.6 : jit * 0.2);
          if (accept) {
            const idx = y * estado.cols + x;
            estado.eraseBuf[idx] = Math.max(estado.eraseBuf[idx], dur * falloff);
          }
        }
      }
    }

    function eventToCell(ev: PointerEvent | MouseEvent | TouchEvent): { cx: number; cy: number } {
      const rect = asciiPre.getBoundingClientRect();
      const touch = 'touches' in ev && ev.touches.length ? ev.touches[0] : (ev as PointerEvent);
      const ex = touch.clientX - rect.left;
      const ey = touch.clientY - rect.top;
      let cx = Math.floor(ex / estado.cellW);
      let cy = Math.floor(ey / estado.cellH);
      if (cx < 0) cx = 0;
      else if (cx >= estado.cols) cx = estado.cols - 1;
      if (cy < 0) cy = 0;
      else if (cy >= estado.rows) cy = estado.rows - 1;
      return { cx, cy };
    }

    function onMove(ev: Event) {
      const p = eventToCell(ev as PointerEvent);
      applyErase(p.cx, p.cy);
    }

    asciiPre.addEventListener('pointermove', onMove);
    asciiPre.addEventListener('touchstart', onMove, { passive: true });
    asciiPre.addEventListener('touchmove', onMove, { passive: true });

    function sampleBands(x: number, y: number, t: number, rowNorm: number) {
      const s = estado.sShort || 1;
      let u = x / s;
      let v = y / s;
      u -= CFG.driftX * t;
      v -= CFG.driftY * t;
      const wt = t * CFG.warpSpeed;
      const wx =
        CFG.warpAmp * fbm(u * CFG.warpScale + 10.1 + wt, v * CFG.warpScale - 9.3 - wt, 3, 0.55, 2);
      const wy =
        CFG.warpAmp * fbm(u * CFG.warpScale - 30.9 - wt, v * CFG.warpScale + 19.7 + wt, 3, 0.8, 2);
      const ang = (CFG.angleDeg * Math.PI) / 180;
      const rx = (u + wx) * Math.cos(ang) + (v + wy) * Math.sin(ang);
      const bandWave = 0.5 + 0.5 * Math.sin(rx * Math.PI * 2 * (CFG.frequency / 2));
      const ink = Math.pow(bandWave, CFG.contrast);
      const gap = 1 - ink;
      let gLevel = CFG.gapLevel;
      if (CFG.gapFan.enabled) {
        const fan = (1 - rowNorm) * CFG.gapFan.strength;
        gLevel += fan;
      }
      if (CFG.bandJitter.enabled) {
        const j = fbm(u * CFG.bandJitter.scale + 77.1, v * CFG.bandJitter.scale - 99.8, 3, 0.55, 2);
        gLevel += CFG.bandJitter.amp * (j - 0.5) * 2 + Math.sin(t * CFG.bandJitter.speed) * 0.02;
      }
      const aL = gLevel - CFG.edgeWidth;
      const bL = gLevel + CFG.edgeWidth;
      const tLine = clamp(1 - (gap - aL) / (bL - aL), 0, 1);
      const tGap = clamp((gap - aL) / (bL - aL), 0, 1);
      const bandIndex = Math.floor(rx * CFG.frequency);
      return { u: u + wx, v: v + wy, bandIndex, tLine, tGap };
    }

    function baseChar(x: number, y: number, t: number, b: ReturnType<typeof sampleBands>): string {
      const u = b.u;
      const v = b.v;
      const bandIndex = b.bandIndex;
      const tLine = b.tLine;
      const tGap = b.tGap;
      if (inGapCloud(u, v, t)) return ' ';
      if (inAnyStreak(u, v, t)) return CFG.streaks.char;
      if (tLine > CFG.lineThreshold) {
        const h = hash32(bandIndex * 73856093);
        return pickFrom(CFG.lineSet, h);
      }
      if (tGap > CFG.gapThreshold) {
        const h = hash32(bandIndex * 19349663);
        return pickFrom(CFG.gapSet, h);
      }
      const slice = Math.floor(t * CFG.randomChangeHz);
      const h2 = hash32((x + 1) * 15485863 ^ ((y + 1) * 32452843) ^ (slice * 49979687));
      return CFG.randomSet[h2 % CFG.randomSet.length];
    }

    function chooseChar(x: number, y: number, t: number, b: ReturnType<typeof sampleBands>): string {
      const idx = y * estado.cols + x;
      if (estado.eraseBuf[idx] > 0) return ' ';
      return baseChar(x, y, t, b);
    }

    let pausedAt: number | null = null;

    function render(now: number) {
      if (cancelado) return;
      if (now - estado.lastFrame < 1000 / CFG.fpsCap) {
        rafRef.current = requestAnimationFrame(render);
        return;
      }
      const t = animacaoDeFundoAtiva ? (now - estado.t0) / 1000 : 0;
      const dt = t - estado.lastT;
      estado.lastT = t;
      estado.lastFrame = now;
      if (CFG.erase.enabled) {
        const decay = dt > 0 ? dt : 0.016;
        for (let i = 0; i < estado.eraseBuf.length; i++) {
          const v = estado.eraseBuf[i] - decay;
          estado.eraseBuf[i] = v > 0 ? v : 0;
        }
      }
      let out = '';
      for (let y = 0; y < estado.rows; y++) {
        const rowNorm = estado.rows <= 1 ? 0 : y / (estado.rows - 1);
        for (let x = 0; x < estado.cols; x++) {
          const b = sampleBands(x, y, t, rowNorm);
          out += chooseChar(x, y, t, b);
        }
        if (y < estado.rows - 1) out += '\n';
      }
      if (!cancelado) asciiPre.textContent = out;
      if (!cancelado) rafRef.current = requestAnimationFrame(render);
    }

    const onVisibility = () => {
      if (document.visibilityState === 'hidden') {
        pausedAt = performance.now();
      } else if (pausedAt !== null) {
        const d = performance.now() - pausedAt;
        estado.t0 += d;
        pausedAt = null;
        estado.lastFrame = 0;
      }
    };

    computeGrid();
    initStreaks(0, estado.ST.list);
    document.addEventListener('visibilitychange', onVisibility);

    const ro = new ResizeObserver(() => {
      computeGrid();
      initStreaks(0, estado.ST.list);
    });
    ro.observe(root);
    roRef.current = ro;

    const start = () => {
      if (document.fonts?.ready) {
        void document.fonts.ready.then(() => {
          computeGrid();
          initStreaks(0, estado.ST.list);
          rafRef.current = requestAnimationFrame(render);
        });
      } else {
        computeGrid();
        initStreaks(0, estado.ST.list);
        rafRef.current = requestAnimationFrame(render);
      }
    };
    start();

    return () => {
      cancelado = true;
      document.removeEventListener('visibilitychange', onVisibility);
      asciiPre.removeEventListener('pointermove', onMove);
      asciiPre.removeEventListener('touchstart', onMove);
      asciiPre.removeEventListener('touchmove', onMove);
      cancelAnimationFrame(rafRef.current);
      ro.disconnect();
      estadoRef.current = null;
    };
  }, [hostRef, preRef, animacaoDeFundoAtiva, textoLinha]);
}
