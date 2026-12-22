import Link from 'next/link';
import { type ReactNode } from 'react';

type OptionProps = {
    href: string;
    icon: ReactNode;
    title: string;
    description: string;
    cta: string;
};

export function Option({ href, icon, title, description, cta }: OptionProps) {
    return (
        <Link href={href}>
            <div className="bg-white rounded-2xl shadow-2xl p-8 hover:shadow-3xl transition-all hover:scale-105 cursor-pointer h-full flex flex-col justify-center">
                <div className="text-5xl mb-4">{icon}</div>
                <h3 className="text-3xl font-bold text-gray-800 mb-3">{title}</h3>
                <p className="text-gray-600 mb-6 flex-grow">{description}</p>
                <div className="flex items-center text-purple-600 font-semibold">
                    {cta}
                    <span className="ml-2">→</span>
                </div>
            </div>
        </Link>
    );
}
