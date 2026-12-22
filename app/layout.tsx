import { type ReactNode } from 'react';
import './globals.css';
import Nav from '@/components/ui/nav/nav';
import Footer from '@/components/ui/footer/footer';

export default function RootLayout({ children }: { children: ReactNode }) {
    return (
        <html lang="it">
            <head>
                <title>Tombola</title>
                <meta charSet="UTF-8" />
                <meta name="viewport" content="width=device-width" />
                <link rel="manifest" href="/site.webmanifest" />
            </head>
            <body className="flex min-h-dvh flex-col">
                <Nav />
                {children}
                <Footer />
            </body>
        </html>
    );
}
