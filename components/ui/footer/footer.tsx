import Image from 'next/image';
import { assetPath } from '@/lib/asset-path';

export default function Footer() {
    const repoUrl = 'https://github.com/gerzin/tombola';
    return (
        <footer className="bg-black bg-opacity-30 text-white py-8 px-6 print:hidden">
            <div className="max-w-7xl mx-auto text-center">
                <p className="text-blue-100">Divertiti a giocare a Tombola! 🎉</p>
                <div className="mt-4 flex justify-center">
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
