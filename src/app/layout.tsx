import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'DeFiPulse BSC | Maximize Your Crypto Yields',
  description: 'Automated yield aggregation, portfolio management, and gas-optimized swaps on Binance Smart Chain.',
  keywords: 'DeFi, BSC, Yield Farming, Crypto, Binance Smart Chain, Portfolio Management',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
