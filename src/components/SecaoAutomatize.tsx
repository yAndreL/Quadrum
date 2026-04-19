import type { LucideIcon } from 'lucide-react';
import { Camera, Clock, Copy, Download, FileWarning, Layers } from 'lucide-react';
import { CartaoVidroHover3d } from './ui/CartaoVidroHover3d';

const BLOCO_A = {
  barra: 'Reduza retrabalho na conferência',
  itens: [
    {
      titulo: 'Evidência obrigatória',
      texto: 'Nada de “marquei feito”: o cartão só fecha com anexo validado pelo tipo MIME e tamanho.',
      Icone: Camera,
    },
    {
      titulo: 'Fila de revisão',
      texto: 'Alertas viram fila priorizada para o gestor — com contexto, não só um ping vermelho.',
      Icone: FileWarning,
    },
    {
      titulo: 'Janelas de tempo',
      texto: 'Detecte conclusão fora do SLA ou tempos impossíveis frente ao esforço declarado.',
      Icone: Clock,
    },
  ],
} as const;

const BLOCO_B = {
  barra: 'Trabalho complexo com rastro',
  itens: [
    {
      titulo: 'Checklists em escala',
      texto: 'Modelos por tipo de grupo: manutenção, abertura de loja, onboarding de ponto.',
      Icone: Layers,
    },
    {
      titulo: 'Duplicidade de mídia',
      texto: 'Mesmo arquivo em tarefas diferentes acende alerta — útil para auditoria visual rápida.',
      Icone: Copy,
    },
    {
      titulo: 'Exportação',
      texto: 'CSV e relatório por período para quem ainda vive no spreadsheet (roadmap).',
      Icone: Download,
    },
  ],
} as const;

type ItemGrade = { titulo: string; texto: string; Icone: LucideIcon };

function GradeBloco({ barra, itens }: { barra: string; itens: readonly ItemGrade[] }) {
  return (
    <CartaoVidroHover3d className="overflow-hidden rounded-2xl">
      <div className="oh-mono border-b border-white/10 bg-black/35 px-4 py-2 text-center text-[11px] font-medium uppercase tracking-wide text-[var(--oh-ink)]/85 backdrop-blur-sm sm:text-left">
        {barra}
      </div>
      <div className="grid gap-6 p-6 sm:grid-cols-3 sm:p-8">
        {itens.map(({ titulo, texto, Icone }) => (
          <div
            key={titulo}
            className="flex flex-col items-center text-center sm:items-start sm:text-left"
          >
            <div className="mb-4 flex aspect-square w-full max-w-[140px] items-center justify-center rounded-2xl border border-white/10 bg-black/40">
              <Icone className="size-10 text-[var(--oh-yellow)]" strokeWidth={1.25} aria-hidden />
            </div>
            <h3 className="text-lg font-semibold text-[var(--oh-ink)]">{titulo}</h3>
            <p className="mt-2 text-sm leading-relaxed text-[var(--oh-ink-soft)]">{texto}</p>
          </div>
        ))}
      </div>
    </CartaoVidroHover3d>
  );
}

export function SecaoAutomatize() {
  return (
    <section
      id="automatize"
      data-reveal
      className="scroll-mt-20 border-b border-white/10 bg-transparent px-4 py-16 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <h2 className="text-center text-3xl font-bold tracking-tight text-[var(--oh-ink)] sm:text-4xl">
          Automatize a conferência, não a confiança
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-center text-base text-[var(--oh-ink-soft)]">
          Padrões e filas liberam o gestor para julgar exceção — o trabalho braçal de caçar prova some.
        </p>
        <div className="mt-12 space-y-10">
          <GradeBloco barra={BLOCO_A.barra} itens={BLOCO_A.itens} />
          <GradeBloco barra={BLOCO_B.barra} itens={BLOCO_B.itens} />
        </div>
      </div>
    </section>
  );
}
