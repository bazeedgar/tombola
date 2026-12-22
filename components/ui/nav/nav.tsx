'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
const Nav = () => {
    const pathname = usePathname();
    return (
        <nav className="bg-black bg-opacity-10 backdrop-blur-md text-white py-4 px-6 print:hidden">
            <div className="max-w-7xl mx-auto flex justify-between items-center">
                <Link href="/" className="text-2xl font-bold hover:text-blue-200">
                    🎰 Tombola
                </Link>

                {pathname !== '/' && (
                    <Link href="/" className="text-white hover:text-blue-200">
                        Indietro
                    </Link>
                )}
            </div>
        </nav>
    );
};

export default Nav;
