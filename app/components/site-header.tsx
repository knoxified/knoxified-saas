'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const NAV_LINKS = [
  { href: '/systems', label: 'Systems', desc: 'Ready-made setups for your industry', icon: 'layers' },
  { href: '/automations', label: 'Automations', desc: 'Workflows that run on their own', icon: 'bolt' },
  { href: '/pricing', label: 'Pricing', desc: 'Plans and credits', icon: 'tag' },
  { href: '/blog', label: 'Blog', desc: 'Guides and updates', icon: 'book' },
  { href: '/about', label: 'About', desc: 'Who we are', icon: 'info' },
  { href: '/contact', label: 'Contact', desc: 'Talk to us', icon: 'mail' },
];

function NavIcon({ name }: { name: string }) {
  const p = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" {...p}>
      {name === 'layers' && (<><path d="M12 3l9 5-9 5-9-5 9-5z" /><path d="M3 13l9 5 9-5" /></>)}
      {name === 'bolt' && <path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z" />}
      {name === 'tag' && (<><path d="M3 12V4a1 1 0 011-1h8l9 9-9 9-9-9z" /><circle cx="8" cy="8" r="1.2" /></>)}
      {name === 'book' && (<><path d="M4 5a2 2 0 012-2h13v16H6a2 2 0 00-2 2V5z" /><path d="M4 19a2 2 0 012-2h13" /></>)}
      {name === 'info' && (<><circle cx="12" cy="12" r="9" /><path d="M12 11v5M12 8h.01" /></>)}
      {name === 'mail' && (<><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 6 9-6" /></>)}
    </svg>
  );
}

const DASHBOARD_URL = 'https://dashboard.knoxified.org';

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const isActive = (href: string) => pathname === href || pathname.startsWith(href + '/');

  // Close the menu whenever the route changes
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Lock page scroll while the menu is open, close on Escape
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const focusRing = 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70';

  return (
    <header className="sticky top-0 z-50 w-full bg-[#070B16]/80 backdrop-blur-xl">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between gap-3">
        <Link href="/" className={`flex items-center space-x-2 sm:space-x-3 group shrink-0 rounded-md ${focusRing}`}>
          <img
            src="/logo.png"
            alt="Knoxified Logo"
            className="w-7 h-7 sm:w-8 sm:h-8 object-contain opacity-90 group-hover:opacity-100 transition-opacity drop-shadow-[0_0_10px_rgba(6,182,212,0.5)]"
          />
          <span className="text-lg sm:text-xl font-bold tracking-tight text-slate-50">Knoxified</span>
        </Link>

        {/* Desktop navigation */}
        <nav className="hidden lg:flex items-center gap-1 text-sm font-medium">
          {NAV_LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              aria-current={isActive(l.href) ? 'page' : undefined}
              className={`relative px-3 py-2 rounded-md transition-colors ${focusRing} ${
                isActive(l.href) ? 'text-cyan-300' : 'text-slate-300 hover:text-cyan-300'
              }`}
            >
              {l.label}
              {isActive(l.href) && (
                <span className="absolute left-3 right-3 -bottom-0.5 h-px bg-gradient-to-r from-cyan-400 to-violet-400 shadow-[0_0_8px_rgba(34,211,238,0.8)]" />
              )}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          {/* Dashboard button: desktop only (lives in the menu on mobile) */}
          <a
            href={DASHBOARD_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={`hidden lg:inline-flex items-center gap-2 px-5 py-2 text-sm font-medium text-cyan-200 hover:text-white border border-cyan-400/30 hover:border-cyan-300/70 bg-cyan-400/5 hover:bg-cyan-400/10 rounded-xl backdrop-blur-xl shadow-[0_0_24px_-6px_rgba(34,211,238,0.35)] hover:shadow-[0_0_28px_-4px_rgba(34,211,238,0.55)] transition-all ${focusRing}`}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-300 shadow-[0_0_8px_rgba(34,211,238,0.9)]"></span>
            Dashboard
          </a>

          <Link
            href="/get-started"
            className={`${open ? 'invisible' : ''} px-3.5 py-2 text-xs sm:px-5 sm:text-sm font-semibold whitespace-nowrap text-white rounded-lg bg-gradient-to-r from-cyan-500 via-blue-500 to-violet-500 shadow-[0_0_20px_-2px_rgba(59,130,246,0.55)] hover:shadow-[0_0_28px_0_rgba(34,211,238,0.6)] hover:brightness-110 transition-all ${focusRing}`}
          >
            Get Started
          </Link>

          {/* Hamburger: below lg only */}
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className={`lg:hidden inline-flex items-center justify-center w-11 h-11 -mr-2 rounded-xl text-slate-200 hover:text-cyan-300 transition-colors ${open ? 'bg-cyan-400/10 text-cyan-300' : ''} ${focusRing}`}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h10" />}
            </svg>
          </button>
        </div>
      </div>

      {/* Neon sweep line */}
      <div className="kx-neon-line" aria-hidden="true" />

      {/* Mobile menu panel */}
      {open && (
        <div
          id="mobile-menu"
          className="kx-menu-in lg:hidden absolute top-full left-0 right-0 h-[calc(100dvh-4rem)] overflow-y-auto bg-[#070B16]"
        >
          <div className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-cyan-500/15 blur-3xl" aria-hidden="true" />
          <div className="pointer-events-none absolute bottom-0 -left-24 w-72 h-72 rounded-full bg-violet-500/15 blur-3xl" aria-hidden="true" />

          <nav className="relative container mx-auto px-4 py-4 flex flex-col gap-1.5">
            {NAV_LINKS.map((l) => {
              const active = isActive(l.href);
              return (
                <Link
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  aria-current={active ? 'page' : undefined}
                  className={`group relative flex items-center gap-4 rounded-2xl border px-4 py-2.5 transition-colors ${focusRing} ${
                    active
                      ? 'border-cyan-400/40 bg-cyan-400/10 shadow-[0_0_24px_-8px_rgba(34,211,238,0.6)]'
                      : 'border-white/5 bg-white/[0.03] hover:border-cyan-400/25 hover:bg-white/[0.05]'
                  }`}
                >
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border ${
                      active ? 'border-cyan-300/50 text-cyan-200 bg-cyan-400/10' : 'border-white/10 text-slate-300 bg-white/[0.04] group-hover:text-cyan-200'
                    }`}
                  >
                    <NavIcon name={l.icon} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className={`block text-base font-medium ${active ? 'text-cyan-200' : 'text-slate-100'}`}>{l.label}</span>
                    <span className="block text-[13px] text-slate-400">{l.desc}</span>
                  </span>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-slate-500 group-hover:text-cyan-300" aria-hidden="true">
                    <path d="M9 6l6 6-6 6" />
                  </svg>
                </Link>
              );
            })}

            <div className="flex flex-col gap-2.5 pt-4 pb-28">
              <Link
                href="/get-started"
                onClick={() => setOpen(false)}
                className={`w-full text-center px-5 py-3 text-base font-semibold text-white rounded-xl bg-gradient-to-r from-cyan-500 via-blue-500 to-violet-500 shadow-[0_0_28px_-4px_rgba(59,130,246,0.6)] ${focusRing}`}
              >
                Get Started
              </Link>
              <a
                href={DASHBOARD_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={`w-full text-center px-5 py-3 text-base font-medium text-cyan-200 border border-cyan-400/30 bg-cyan-400/5 rounded-xl ${focusRing}`}
              >
                Dashboard
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
