
import Link from 'next/link';
import { ThemeToggle } from './theme-toggle';

const navItems = [
  { label: 'Projects', href: '/#projects' },
  { label: 'About', href: '/#about' },
  { label: 'Experience', href: '/#experience' },
  { label: 'Certifications', href: '/#certifications' },
  { label: 'Contact', href: '/#contact' },
];

export function Header() {
  return (
    <header className="site-header">
      <Link className="wordmark" href="/" aria-label="Selva — home">
        S<span>.</span>
      </Link>

      <nav className="site-nav" aria-label="Main navigation">
        {navItems.map((item) => (
          <Link className="nav-link" href={item.href} key={item.label}>
            {item.label}
          </Link>
        ))}
        <ThemeToggle />
      </nav>
    </header>
  );
}
