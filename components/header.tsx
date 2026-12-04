import Link from 'next/link';
import { ThemeToggle } from './theme-toggle';
export function Header() { return <header className="site-header"><Link className="wordmark" href="/">S<span>.</span></Link><nav><a href="/#work">Work</a><a href="/#about">About</a><a href="/#experience">Experience</a><a href="/#certifications">Certifications</a><a href="/#contact">Contact</a><ThemeToggle/></nav></header>; }
