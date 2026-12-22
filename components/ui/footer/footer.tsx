import Image from 'next/image';
import { assetPath } from '@/lib/asset-path';
import { FooterPhrase } from './footer-phrase';

export default function Footer() {
    const repoUrl = 'https://github.com/gerzin/tombola';
    return (
        <footer className="border-t border-white/10 bg-black px-6 py-2 text-white print:hidden">
            {/* Two equal columns keep the logo in place while the phrase changes. */}
            <div className="max-w-7xl mx-auto flex flex-col items-center sm:grid sm:grid-cols-2 sm:gap-4">
                <div className="w-full sm:justify-self-end">
                    <FooterPhrase />
                </div>
                <a
                    href={repoUrl}
                    className="inline-block justify-self-start transition-opacity hover:opacity-80"
                >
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
