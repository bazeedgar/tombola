interface ExtractedNumbersProps {
    numbers: number[];
}

export function ExtractedNumbers({ numbers }: ExtractedNumbersProps) {
    return (
        <div className="panel p-4">
            <p className="mb-3 text-xs font-semibold tracking-widest text-cream/45 uppercase">
                Numeri estratti in ordine
            </p>
            {numbers.length === 0 ? (
                <p className="text-sm text-cream/40">Nessun numero estratto</p>
            ) : (
                <ol className="flex flex-wrap gap-1.5">
                    {numbers.map((num, index) => (
                        <li
                            key={num}
                            title={`Estrazione n. ${index + 1}`}
                            className={`flex size-9 animate-pop items-center justify-center rounded-full text-sm font-bold tabular-nums motion-reduce:animate-none ${
                                index === numbers.length - 1
                                    ? 'bg-crimson text-white ring-2 ring-gold-light'
                                    : 'bg-cream/10 text-cream/80'
                            }`}
                        >
                            {num}
                        </li>
                    ))}
                </ol>
            )}
        </div>
    );
}
