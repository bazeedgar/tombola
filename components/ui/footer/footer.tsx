import Image from 'next/image';
import { assetPath } from '@/lib/asset-path';

export default function Footer() {
    const repoUrl = 'https://github.com/gerzin/tombola';
    return (
        <footer className="border-t border-white/10 bg-black px-6 py-6 text-white print:hidden">
            <div className="max-w-7xl mx-auto text-center">
                <p className="text-sm text-white/60">Divertiti a giocare a Tombola! 🎉</p>
                <div className="mt-3 flex justify-center">
                    <a href={repoUrl} className="inline-block hover:opacity-80 transition-opacity">
                        <Image
                            src={assetPath('/GitHub_Lockup_White_Clearspace.svg')}
                            alt="GitHub"
                            width={120}
                            height={40}
                        />
                    </a>
                </div>
            </div>
        </footer>
    );
}
