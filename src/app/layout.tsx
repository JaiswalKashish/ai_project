import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'NeuralFlow AI — Next-Gen Data Automation Platform',
  description:
    'NeuralFlow AI is an advanced AI-driven data automation platform that transforms your workflows with intelligent pipelines, real-time analytics, and enterprise-grade reliability.',
  keywords: [
    'AI automation', 'data pipeline', 'machine learning',
    'workflow automation', 'enterprise AI', 'data platform',
  ],
  authors: [{ name: 'NeuralFlow AI' }],
  creator: 'NeuralFlow AI',
  metadataBase: new URL('https://neuralflow.ai'),
  openGraph: {
    type: 'website',
    url: 'https://neuralflow.ai',
    title: 'NeuralFlow AI — Next-Gen Data Automation Platform',
    description: 'Transform your data workflows with AI-powered automation, real-time analytics, and intelligent pipelines.',
    siteName: 'NeuralFlow AI',
    images: [{ url: '/og-image.svg', width: 1200, height: 630, alt: 'NeuralFlow AI Platform' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'NeuralFlow AI — Next-Gen Data Automation Platform',
    description: 'Transform your data workflows with AI-powered automation, real-time analytics, and intelligent pipelines.',
    images: ['/og-image.svg'],
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="canonical" href="https://neuralflow.ai" />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
      </head>
      <body>
        {/* Page Loader — exits within 500ms budget */}
        <div id="page-loader" aria-hidden="true">
          <div className="loader-ring" />
        </div>
        {children}
      </body>
    </html>
  );
}
