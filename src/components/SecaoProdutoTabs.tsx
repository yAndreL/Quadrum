import { useState } from 'react';
import { CartaoVidroHover3d } from './ui/CartaoVidroHover3d';

const ABAS = [
  { id: 'quadro', rotulo: 'Quadro' },
  { id: 'api', rotulo: 'API' },
  { id: 'campo', rotulo: 'Campo' },
] as const;

type IdAba = (typeof ABAS)[number]['id'];

export function SecaoProdutoTabs() {
  const [aba, setAba] = useState<IdAba>('quadro');

  return (
    <section
      id="produto"
      data-reveal
      className="scroll-mt-20 border-b border-white/10 bg-transparent px-4 py-16 sm:px-6 lg:px-8"
    >
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-2 lg:items-start lg:gap-14">
        <div>
          <div className="mb-6 flex flex-wrap gap-2">
            {ABAS.map(({ id, rotulo }) => (
              <button
                key={id}
                type="button"
                onClick={() => setAba(id)}
                className={`oh-mono cursor-pointer rounded-full px-4 py-2 text-xs font-medium uppercase tracking-wide transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--oh-yellow)] ${
                  aba === id
                    ? 'bg-[var(--oh-yellow)] text-[var(--oh-void)]'
                    : 'bg-white/[0.06] text-[var(--oh-ink-soft)] hover:bg-white/[0.1] hover:text-[var(--oh-ink)]'
                }`}
              >
                {rotulo}
              </button>
            ))}
          </div>

          {aba === 'quadro' ? (
            <>
              <h2 className="text-3xl font-bold tracking-tight text-[var(--oh-ink)]">Quadro</h2>
              <p className="mt-3 max-w-md text-lg leading-relaxed text-[var(--oh-ink-soft)]">
                Colunas e cartões familiares — com bloqueio de conclusão até enviar a evidência exigida pela política da
                tarefa.
              </p>
              <a
                href="#cta"
                className="mt-6 inline-flex cursor-pointer rounded-xl border border-[var(--oh-glow)]/35 px-5 py-2.5 text-sm font-semibold text-[var(--oh-ink)] transition-colors hover:border-[var(--oh-yellow)]/45 hover:bg-white/[0.05] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--oh-glow)]"
              >
                Criar quadro piloto
              </a>
            </>
          ) : null}

          {aba === 'api' ? (
            <>
              <h2 className="text-3xl font-bold tracking-tight text-[var(--oh-ink)]">API</h2>
              <p className="mt-3 max-w-md text-lg leading-relaxed text-[var(--oh-ink-soft)]">
                Integre criação de tarefas, upload de evidências e webhooks de “revisão necessária” no seu ERP ou BPM.
              </p>
              <span className="mt-6 inline-block rounded-xl border border-dashed border-white/25 bg-white/[0.04] px-5 py-2.5 text-sm font-medium text-[var(--oh-ink-soft)]">
                Documentação em roadmap
              </span>
            </>
          ) : null}

          {aba === 'campo' ? (
            <>
              <h2 className="text-3xl font-bold tracking-tight text-[var(--oh-ink)]">Campo</h2>
              <p className="mt-3 max-w-md text-lg leading-relaxed text-[var(--oh-ink-soft)]">
                Progressive Web App para foto georreferenciada opcional e modo offline enfileirando envios.
              </p>
              <a
                href="#faq"
                className="mt-6 inline-flex cursor-pointer rounded-xl border border-[var(--oh-glow)]/35 px-5 py-2.5 text-sm font-semibold text-[var(--oh-ink)] transition-colors hover:border-[var(--oh-yellow)]/45 hover:bg-white/[0.05] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--oh-glow)]"
              >
                Ver requisitos mobile
              </a>
            </>
          ) : null}
        </div>

        <CartaoVidroHover3d variante="vidro-forte" className="overflow-hidden rounded-2xl p-1">
          <div className="flex items-center gap-2 rounded-t-xl border-b border-white/10 bg-black/40 px-3 py-2 backdrop-blur-sm">
            <span className="size-2.5 rounded-full bg-[#ff5f57]" />
            <span className="size-2.5 rounded-full bg-[#febc2e]" />
            <span className="size-2.5 rounded-full bg-[#28c840]" />
            <span className="oh-mono ml-2 text-[10px] text-[var(--oh-ink-soft)]">evidencia.log — Quadrum</span>
          </div>
          <pre className="oh-mono max-h-[320px] overflow-auto rounded-b-xl bg-black/55 p-4 text-left text-[11px] leading-relaxed text-[var(--oh-ink)]/90 sm:text-xs">
            {aba === 'quadro' ? (
              <>
                {`[2026-04-18 09:12:01] TAREFA #4821 "Conferir geladeira B"\n`}
                {`  status: EM_EXECUCAO → CONCLUIDA (bloqueado até evidência)\n`}
                {`  anexo: foto_01.jpg (2.1 MB) sha256=9f3…a2\n`}
                {`  validação: OK | tempo_exec: 14m (dentro da janela)\n`}
                {`\n[2026-04-18 09:04:12] ALERTA padrao=midia_repetida\n`}
                {`  tarefa #4810 ↔ #4802 | mesma impressão digital\n`}
                {`  ação: ENFILEIRADO_REVISAO_HUMANA\n`}
              </>
            ) : null}
            {aba === 'api' ? (
              <>
                {`POST /v1/tarefas/{id}/evidencias\n`}
                {`Content-Type: multipart/form-data\n`}
                {`---\n`}
                {`201 Created\n`}
                {`{ "id": "ev_9k2", "revisao": false }\n`}
              </>
            ) : null}
            {aba === 'campo' ? (
              <>
                {`FILA_OFFLINE: 2 pendentes\n`}
                {`  → tarefa #120 foto (sync quando online)\n`}
                {`  → tarefa #121 log.txt\n`}
              </>
            ) : null}
          </pre>
        </CartaoVidroHover3d>
      </div>
    </section>
  );
}
