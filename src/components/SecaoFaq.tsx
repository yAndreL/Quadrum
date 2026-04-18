import { Plus } from 'lucide-react';
import { CartaoVidroHover3d } from './ui/CartaoVidroHover3d';

const PERGUNTAS = [
  {
    pergunta: 'Quais tipos de arquivo posso anexar?',
    resposta:
      'No desenho do produto, combinamos foto (JPEG/WEBP), imagens de tela (PNG) e texto ou export de log (TXT/JSON com limite de tamanho). Na implementação final, valide MIME e antivírus no servidor.',
  },
  {
    pergunta: 'Quem vê as evidências?',
    resposta:
      'Apenas perfis com permissão naquele quadro ou projeto. Tenant e escopo vêm do login — não do parâmetro da URL.',
  },
  {
    pergunta: 'Funciona no celular?',
    resposta:
      'Sim: captura direto da câmera ou galeria para tarefas de campo. A interface do quadro é responsiva.',
  },
  {
    pergunta: 'As validações substituem o gestor?',
    resposta:
      'Não. Elas sugerem fila de revisão e destacam risco. A decisão final continua humana, com trilha registrada.',
  },
  {
    pergunta: 'Haverá integrações (API, Slack, e-mail)?',
    resposta:
      'Planejado por roadmap: webhooks para eventos de tarefa e exportação para auditoria. Entre em contato para priorizar.',
  },
] as const;

export function SecaoFaq() {
  return (
    <section
      id="faq"
      data-reveal
      className="scroll-mt-20 border-b border-white/10 bg-transparent px-4 py-16 sm:px-6 lg:px-8"
    >
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-4">
          <h2 className="text-3xl font-bold tracking-tight text-[var(--oh-ink)] sm:text-4xl">FAQ</h2>
          <a
            href="mailto:contato@quadrum.exemplo"
            className="mt-6 inline-flex cursor-pointer rounded-xl border border-[var(--oh-glow)]/35 px-5 py-2.5 text-sm font-semibold text-[var(--oh-ink)] transition-colors hover:border-[var(--oh-yellow)]/45 hover:bg-white/[0.05] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--oh-glow)]"
          >
            Fale conosco
          </a>
        </div>

        <CartaoVidroHover3d className="space-y-0 rounded-2xl px-2 sm:px-4 lg:col-span-7 lg:col-start-6">
          {PERGUNTAS.map(({ pergunta, resposta }, i) => (
            <details
              key={pergunta}
              className={`group border-white/10 py-1 ${i > 0 ? 'border-t' : ''}`}
            >
              <summary className="flex cursor-pointer list-none items-start justify-between gap-4 py-4 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--oh-ink)] focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden">
                <span className="text-lg font-semibold text-[var(--oh-ink)] pr-2">{pergunta}</span>
                <Plus
                  className="mt-0.5 size-7 shrink-0 text-[var(--oh-ink)] transition-transform duration-200 ease-out group-open:rotate-45"
                  strokeWidth={1.5}
                  aria-hidden
                />
              </summary>
              <div className="pb-4 pt-0">
                <p className="text-sm leading-relaxed text-[var(--oh-ink-soft)]">{resposta}</p>
              </div>
            </details>
          ))}
        </CartaoVidroHover3d>
      </div>
    </section>
  );
}
