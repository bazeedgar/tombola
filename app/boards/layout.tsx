import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { SITE_URL } from '@/lib/site';

export const metadata: Metadata = {
    title: 'Cartelle della tombola da stampare (PDF)',
    description:
        'Crea gratis cartelle della tombola personalizzate, singole o in fogli da 6, e scaricale in PDF da stampare.',
    alternates: { canonical: `${SITE_URL}/boards/` },
};

export default function BoardsLayout({ children }: { children: ReactNode }) {
    return children;
}
