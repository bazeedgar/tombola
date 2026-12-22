'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { GameIcon } from '@/components/ui/game-icon/game-icon';
const Nav = () => {
    const pathname = usePathname();
    return (
        <nav className="border-b border-white/10 bg-black px-4 py-2 text-white lg:px-6 lg:py-3 print:hidden">
            <div className="max-w-7xl mx-auto flex justify-between items-center">
                <Link
                    href="/"
                    className="flex items-center gap-2.5 font-display text-2xl font-bold tracking-tight transition-colors hover:text-gold-light"
                >
                    <GameIcon className="h-8 w-8" />
                    Tombola
                </Link>

                {pathname !== '/' && (
                    <Link
                        href="/"
                        className="rounded-full border border-white/15 px-4 py-1.5 text-sm font-medium text-white/80 transition-colors hover:border-gold/60 hover:text-gold-light"
                    >
                        ← Indietro
                    </Link>
                )}
            </div>
        </nav>
    );
};

export default Nav;
