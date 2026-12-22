import Image from 'next/image';
import { assetPath } from '@/lib/asset-path';

export default function Footer() {
    const repoUrl = 'https://github.com/gerzin/tombola';
    return (
        <footer className="border-t border-white/10 bg-black px-6 py-2 text-white print:hidden">
            <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-center gap-x-4">
                <p className="text-sm text-white/60">Divertiti a giocare a Tombola! 🎉</p>
                <a href={repoUrl} className="inline-block transition-opacity hover:opacity-80">
                    <Image
                        src={assetPath('/GitHub_Lockup_White_Clearspace.svg')}
                        alt="GitHub"
                        width={108}
                        height={36}
                    />
                </a>
            </div>
        </footer>
    );
}
