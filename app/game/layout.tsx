import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { SITE_URL } from '@/lib/site';

export const metadata: Metadata = {
    title: 'Tombola online con tabellone e smorfia',
    description:
        'Estrai i numeri della tombola online, con tabellone, estrazione automatica e smorfia napoletana e siciliana.',
    alternates: { canonical: `${SITE_URL}/game/` },
};

export default function GameLayout({ children }: { children: ReactNode }) {
    return children;
}
