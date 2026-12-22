interface ExtractedNumbersProps {
    numbers: number[];
}

export function ExtractedNumbers({ numbers }: ExtractedNumbersProps) {
    return (
        <div className="bg-white bg-opacity-10 backdrop-blur rounded-xl p-4">
            <p className="text-white font-semibold mb-3">Numeri estratti in ordine</p>
            {numbers.length === 0 ? (
                <p className="text-white/70 text-sm">Nessun numero estratto</p>
            ) : (
                <ol className="flex flex-wrap gap-2">
                    {numbers.map((num, index) => (
                        <li
                            key={num}
                            className="flex items-center gap-1 rounded-full bg-white px-3 py-1 font-bold text-gray-800 shadow"
                        >
                            <span className="text-xs text-purple-600">{index + 1}.</span>
                            {num}
                        </li>
                    ))}
                </ol>
            )}
        </div>
    );
}
