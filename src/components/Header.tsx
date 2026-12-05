import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { profile } from '@/data/profile';
import { navigation } from './navigation';
import { StatusDot } from './StatusDot';

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-50 transition-colors duration-300 ${
        scrolled || open
          ? 'border-b border-border bg-background/80 backdrop-blur-md'
          : 'border-b border-transparent'
      }`}
    >
      <div className="container-page flex h-16 items-center justify-between">
        <Link to="/" className="group flex items-center gap-3" aria-label={`${profile.name}, home`}>
          <span className="flex h-8 w-8 items-center justify-center rounded-md border border-border bg-card font-mono text-xs font-medium text-foreground transition-colors group-hover:border-primary/60">
            LO
          </span>
          <span className="hidden text-sm font-medium text-foreground sm:inline">{profile.name}</span>
        </Link>

        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {navigation.map((item) => (
              <li key={item.href}>
                <NavLink
                  to={item.href}
                  className={({ isActive }) =>
                    `relative rounded-md px-3 py-2 text-sm transition-colors ${
                      isActive ? 'text-foreground' : 'text-muted-foreground hover:text-foreground'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      {item.name}
                      {isActive && (
                        <span className="absolute inset-x-3 -bottom-[13px] h-px bg-primary" />
                      )}
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden items-center gap-4 md:flex">
          {profile.available && (
            <span className="hidden items-center gap-2 text-xs text-muted-foreground lg:flex">
              <StatusDot />
              Open to roles
            </span>
          )}
          <a
            href={profile.resume}
            download={profile.resumeFileName}
            className="btn-secondary h-9 px-3.5"
          >
            Résumé
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? 'Close menu' : 'Open menu'}
          className="-mr-2 inline-flex h-9 w-9 items-center justify-center rounded-md text-muted-foreground hover:bg-secondary hover:text-foreground md:hidden"
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {open && (
        <nav
          id="mobile-nav"
          aria-label="Primary"
          className="h-[calc(100dvh-4rem)] animate-fade-up border-t border-border bg-background px-5 py-6 md:hidden"
        >
          <ul className="space-y-1">
            {[{ name: 'Home', href: '/' }, ...navigation].map((item, i) => (
              <li key={item.href}>
                <NavLink
                  to={item.href}
                  end={item.href === '/'}
                  className={({ isActive }) =>
                    `flex items-baseline gap-4 rounded-md px-2 py-3 text-lg ${
                      isActive ? 'text-foreground' : 'text-muted-foreground'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <span
                        className={`font-mono text-xs tabular-nums ${
                          isActive ? 'text-primary' : 'text-muted-foreground/60'
                        }`}
                      >
                        {String(i).padStart(2, '0')}
                      </span>
                      {item.name}
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>
          <a
            href={profile.resume}
            download={profile.resumeFileName}
            className="btn-secondary mt-8 w-full"
          >
            Download résumé
          </a>
        </nav>
      )}
    </header>
  );
}
