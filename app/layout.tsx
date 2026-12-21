import type { ReactNode } from "react";
import './globals.css'


export default function RootLayout({ children }: { children: ReactNode }) {
    return (
        <html lang="it">
            <head>
                <title>Tombola</title>
                <meta charSet="UTF-8" />
                <meta name="viewport" content="width=device-width" />
            </head>
            <body>{children}</body>
        </html>
    );
}
