
import type { Metadata } from 'next';
import './globals.css';

import { ThemeProvider } from '@/components/theme-provider';
import { Header } from '@/components/header';
import { Analytics } from '@vercel/analytics/next';

export const metadata: Metadata = {
  title: 'Selva — AI / ML Engineer',
  description:
    'Portfolio of Selva — AI, machine learning, GenAI and agentic systems.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider>
          <div className="shell">
            <Header />

            {children}

            <footer className="site-footer">
              <span>© {new Date().getFullYear()} Selva</span>
              <span>Built with curiosity and code.</span>
              <a href="mailto:sriselvasri58@gmail.com">
                Get in touch ↗
              </a>
            </footer>
          </div>
        </ThemeProvider>

        <Analytics />
      </body>
    </html>
  );
}
