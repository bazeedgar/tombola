import { type ReactNode } from 'react';
import { Fraunces, Inter } from 'next/font/google';
import './globals.css';
import Nav from '@/components/ui/nav/nav';
import Footer from '@/components/ui/footer/footer';
import { assetPath } from '@/lib/asset-path';
import { GameGuardProvider } from '@/lib/game-guard';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const fraunces = Fraunces({ subsets: ['latin'], variable: '--font-fraunces' });

export default function RootLayout({ children }: { children: ReactNode }) {
    return (
        <html lang="it" className={`${inter.variable} ${fraunces.variable}`}>
            <head>
                <title>Tombola online gratis – Gioca a Tombola</title>
                <meta charSet="UTF-8" />
                <meta name="viewport" content="width=device-width" />
                <meta name="theme-color" content="#000000" />
                <link rel="manifest" href={assetPath('/site.webmanifest')} />
                <link rel="apple-touch-icon" href={assetPath('/apple-touch-icon.png')} />
            </head>
            <body className="flex min-h-dvh flex-col font-sans antialiased">
                <GameGuardProvider>
                    <Nav />
                    {children}
                    <Footer />
                </GameGuardProvider>
            </body>
        </html>
    );
}
