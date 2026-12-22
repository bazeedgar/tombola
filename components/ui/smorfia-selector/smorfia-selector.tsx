import Image from 'next/image';
import { assetPath } from '@/lib/asset-path';

export type SmorfiaType = 'neapolitan' | 'sicilian';

const OPTIONS: { value: SmorfiaType; label: string; src: string }[] = [
    { value: 'neapolitan', label: 'Napoletana', src: '/naples.png' },
    { value: 'sicilian', label: 'Siciliana', src: '/sicily.svg' },
];

interface SmorfiaSelectorProps {
    value: SmorfiaType;
    onChange: (value: SmorfiaType) => void;
}

export default function SmorfiaSelector({ value, onChange }: SmorfiaSelectorProps) {
    return (
        <div className="bg-white bg-opacity-10 backdrop-blur rounded-xl p-6">
            <span className="block text-white font-semibold mb-4">Dialetto Smorfia</span>
            <div role="radiogroup" aria-label="Dialetto Smorfia" className="grid grid-cols-2 gap-4">
                {OPTIONS.map((option) => {
                    const selected = value === option.value;
                    return (
                        <button
                            key={option.value}
                            type="button"
                            role="radio"
                            aria-checked={selected}
                            onClick={() => onChange(option.value)}
                            className={`flex flex-col items-center gap-3 rounded-xl p-4 font-semibold transition-all ${
                                selected
                                    ? 'bg-white text-gray-800 shadow-xl'
                                    : 'bg-white/10 text-white hover:bg-white/20'
                            }`}
                        >
                            <span
                                className={`relative block h-20 w-20 overflow-hidden rounded-full border-4 bg-white transition-all ${
                                    selected
                                        ? 'border-yellow-400 scale-110'
                                        : 'border-white/60 opacity-80'
                                }`}
                            >
                                <Image
                                    src={assetPath(option.src)}
                                    alt=""
                                    fill
                                    sizes="80px"
                                    className="object-cover"
                                />
                            </span>
                            {option.label}
                        </button>
                    );
                })}
            </div>
        </div>
    );
}
