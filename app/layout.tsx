import { type ReactNode } from 'react';
import './globals.css';
import Nav from '@/components/ui/nav/nav';
import Footer from '@/components/ui/footer/footer';
import { assetPath } from '@/lib/asset-path';

export default function RootLayout({ children }: { children: ReactNode }) {
    return (
        <html lang="it">
            <head>
                <title>Tombola</title>
                <meta charSet="UTF-8" />
                <meta name="viewport" content="width=device-width" />
                <link rel="manifest" href={assetPath('/site.webmanifest')} />
                <link rel="apple-touch-icon" href={assetPath('/apple-touch-icon.png')} />
            </head>
            <body className="flex min-h-dvh flex-col">
                <Nav />
                {children}
                <Footer />
            </body>
        </html>
    );
}
