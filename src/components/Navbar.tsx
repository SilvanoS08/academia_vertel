import { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  onBookTrial: () => void;
}

export function Navbar({ onBookTrial }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { href: '#modalidades', label: 'Modalidades' },
    { href: '#horarios', label: 'Horários' },
    { href: '#planos', label: 'Planos' },
    { href: '#estrutura', label: 'Estrutura' },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0C0D10]/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Brand wordmark only (single line, no descriptors or dots) */}
        <a
          href="#"
          className="font-display text-2xl font-bold tracking-tight text-[#F4F5F7] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C8F135]"
        >
          VÉRTICE
        </a>

        {/* Zone 2: 4 single-line nav links */}
        <nav aria-label="Navegação principal" className="hidden md:flex items-center gap-7">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#A1A6B0] hover:text-[#F4F5F7] hover:underline underline-offset-4 decoration-[#C8F135] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C8F135]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onBookTrial}
            className="hidden sm:inline-flex items-center justify-center rounded-lg bg-[#C8F135] px-4 py-2 text-sm font-semibold text-[#0C0D10] hover:bg-[#D6F75C] active:scale-[0.98] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8F135]"
          >
            Aula Experimental
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/10 text-[#F4F5F7] hover:bg-white/5 md:hidden cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C8F135]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div className="border-t border-white/10 bg-[#0C0D10] px-4 py-4 md:hidden">
          <nav aria-label="Navegação mobile" className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center rounded-lg px-3 text-base font-medium text-[#D1D5DB] hover:bg-white/5 hover:text-[#F4F5F7]"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onBookTrial();
              }}
              className="mt-2 flex min-h-[44px] w-full items-center justify-center rounded-lg bg-[#C8F135] px-4 py-2.5 text-sm font-semibold text-[#0C0D10]"
            >
              Aula Experimental Gratuita
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
