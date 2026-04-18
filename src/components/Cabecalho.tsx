import { Github, Menu, X } from 'lucide-react';
import { useState } from 'react';

const LINKS = [
  { href: '#fluxos', label: 'Produto' },
  { href: '#por-que', label: 'Por que usar' },
  { href: '#automatize', label: 'Recursos' },
  { href: '#faq', label: 'FAQ' },
] as const;

export function Cabecalho() {
  const [menuAberto, setMenuAberto] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--oh-border)] bg-[color:rgb(16_20_38/0.82)] backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <a
          href="#topo"
          className="flex shrink-0 items-center gap-2 text-[0.95rem] font-bold tracking-tight text-[var(--oh-ink)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--oh-yellow)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--oh-cream)] cursor-pointer"
        >
          <span className="flex size-8 items-center justify-center rounded-lg bg-[var(--oh-yellow)] text-xs font-bold text-[var(--oh-void)]">
            Q
          </span>
          Quadrum
        </a>

        <nav
          className="hidden items-center gap-8 text-sm font-medium text-[var(--oh-ink)] md:flex"
          aria-label="Principal"
        >
          {LINKS.map(({ href, label }) => (
            <a
              key={href}
              href={href}
              className="cursor-pointer transition-opacity duration-200 hover:opacity-70 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--oh-ink)] focus-visible:ring-offset-2 rounded-sm"
            >
              {label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href="https://github.com"
            target="_blank"
            rel="noreferrer"
            className="flex cursor-pointer items-center gap-1.5 rounded-lg px-2 py-1.5 text-sm font-medium text-[var(--oh-ink)] transition-colors hover:bg-white/[0.06] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--oh-yellow)]"
          >
            <Github className="size-4" aria-hidden />
            <span className="hidden lg:inline">GitHub</span>
          </a>
          <a
            href="#produto"
            className="cursor-pointer rounded-xl border border-[var(--oh-glow)]/30 bg-transparent px-4 py-2 text-sm font-semibold text-[var(--oh-ink)] transition-colors duration-200 hover:border-[var(--oh-yellow)]/45 hover:bg-white/[0.05] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--oh-glow)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--oh-cream)]"
          >
            Ver API
          </a>
          <a
            href="#cta"
            className="cursor-pointer rounded-xl bg-[var(--oh-yellow)] px-4 py-2 text-sm font-semibold text-[var(--oh-void)] transition-colors duration-200 hover:brightness-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--oh-yellow)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--oh-cream)]"
          >
            Começar grátis
          </a>
        </div>

        <button
          type="button"
          className="flex cursor-pointer items-center justify-center rounded-lg border border-[var(--oh-border)] p-2 text-[var(--oh-ink)] md:hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--oh-ink)]"
          aria-expanded={menuAberto}
          aria-controls="menu-mobile"
          onClick={() => setMenuAberto((v) => !v)}
        >
          {menuAberto ? <X className="size-5" /> : <Menu className="size-5" />}
          <span className="sr-only">Menu</span>
        </button>
      </div>

      {menuAberto ? (
        <div
          id="menu-mobile"
          className="border-t border-[var(--oh-border)] bg-[var(--oh-dark)] px-4 py-6 text-[var(--oh-ink)] md:hidden"
        >
          <nav className="flex flex-col gap-4 text-base font-medium" aria-label="Mobile">
            {LINKS.map(({ href, label }) => (
              <a
                key={href}
                href={href}
                className="cursor-pointer py-1 focus:outline-none focus-visible:underline"
                onClick={() => setMenuAberto(false)}
              >
                {label}
              </a>
            ))}
            <a
              href="#cta"
              className="mt-2 cursor-pointer rounded-xl bg-[var(--oh-yellow)] px-4 py-3 text-center font-semibold text-[var(--oh-void)]"
              onClick={() => setMenuAberto(false)}
            >
              Começar grátis
            </a>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
