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
        <Link
            href={href}
            className="group panel flex flex-col p-6 transition duration-300 hover:-translate-y-1 hover:border-gold/50 hover:bg-cream/[0.06] lg:p-8"
        >
            <div className="mb-5 flex size-20 items-center justify-center rounded-2xl bg-cream/[0.07] ring-1 ring-cream/10 transition-transform duration-300 group-hover:scale-105 group-hover:-rotate-3">
                {icon}
            </div>
            <h3 className="mb-2 font-display text-2xl font-bold text-cream lg:text-3xl">{title}</h3>
            <p className="mb-6 flex-grow text-cream/60">{description}</p>
            <div className="flex items-center gap-2 text-sm font-semibold text-gold">
                {cta}
                <span className="transition-transform duration-300 group-hover:translate-x-1.5">
                    →
                </span>
            </div>
        </Link>
    );
}
