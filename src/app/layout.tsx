import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Simulador de Importação',
  description: 'MVP do sistema de simulação de importação',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
