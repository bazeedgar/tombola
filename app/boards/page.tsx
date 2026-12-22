'use client';

import { useEffect, useState } from 'react';
import Card from '@/components/ui/card/card';
import Stack from '@/components/ui/card/stack';

import { generateBoard, generateSheet } from '@/lib/tombola/boards';
import { buildBoardsPdf, cardLabel, Mode, TEXT_MAX_LENGTH, Unit } from '@/lib/tombola/pdf';

const LIMITS: Record<Mode, { min: number; max: number }> = {
    cards: { min: 1, max: 200 },
    sheets: { min: 1, max: 200 },
};

function createUnits(mode: Mode, count: number): Unit[] {
    if (mode === 'sheets') {
        const sheets = generateSheet();
        return Array.from({ length: count }, () => [...sheets.next().value]);
    }
    const boards = generateBoard();
    return Array.from({ length: count }, () => [boards.next().value]);
}

export default function BoardsPage() {
    const [mode, setMode] = useState<Mode>('cards');
    const [count, setCount] = useState(12);
    const [countInput, setCountInput] = useState('12');
    const [text, setText] = useState('');
    // Single unit shown as a preview, tagged with the mode it was generated for so it can never be shown under another mode.
    const [preview, setPreview] = useState<{ mode: Mode; unit: Unit } | null>(null);
    const [downloading, setDownloading] = useState(false);

    useEffect(() => {
        // Must run after mount: Math.random() during prerender breaks the build and hydration.
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setPreview({ mode, unit: createUnits(mode, 1)[0] });
    }, [mode]);

    const handleModeChange = (next: Mode) => {
        const nextCount = Math.min(Math.max(count, LIMITS[next].min), LIMITS[next].max);
        setMode(next);
        setCount(nextCount);
        setCountInput(String(nextCount));
    };

    const handleDownload = async () => {
        setDownloading(true);
        try {
            const bytes = await buildBoardsPdf(mode, text, createUnits(mode, count));
            const url = URL.createObjectURL(new Blob([bytes], { type: 'application/pdf' }));
            const link = document.createElement('a');
            link.href = url;
            link.download = mode === 'cards' ? 'cartelle-tombola.pdf' : 'fogli-tombola.pdf';
            link.click();
            URL.revokeObjectURL(url);
        } finally {
            setDownloading(false);
        }
    };

    return (
        <>
            <main className="flex-1 bg-gradient-to-br from-[#93032e] via-[#6e0222] to-[#3f0116]">
                <section className="max-w-7xl mx-auto px-6 py-12">
                    <h2 className="text-4xl font-bold text-white mb-8">Crea le tue Cartelle</h2>

                    <div className="grid lg:grid-cols-3 gap-8">
                        <div className="lg:col-span-1">
                            <div className="bg-white rounded-xl shadow-lg p-6 sticky top-6 space-y-5">
                                <h3 className="text-2xl font-bold text-gray-800">
                                    Personalizzazione
                                </h3>

                                <div>
                                    <span className="block text-sm font-semibold text-gray-700 mb-2">
                                        Tipo
                                    </span>
                                    <div className="grid grid-cols-2 gap-2">
                                        {(['cards', 'sheets'] as const).map((value) => (
                                            <button
                                                key={value}
                                                type="button"
                                                onClick={() => handleModeChange(value)}
                                                className={`py-2 px-3 rounded-lg font-semibold border transition-all ${
                                                    mode === value
                                                        ? 'bg-[#93032e] text-white border-[#93032e]'
                                                        : 'bg-white text-gray-700 border-gray-300 hover:border-[#93032e]'
                                                }`}
                                            >
                                                {value === 'cards'
                                                    ? 'Cartelle singole'
                                                    : 'Fogli da 6'}
                                            </button>
                                        ))}
                                    </div>
                                    {mode === 'sheets' && (
                                        <p className="text-[11px] whitespace-nowrap text-gray-500 mt-2">
                                            Ogni foglio contiene tutti i numeri da 1 a 90.
                                        </p>
                                    )}
                                    {mode === 'cards' && (
                                        <p className="text-[11px] whitespace-nowrap text-gray-500 mt-2">
                                            12 cartelle per foglio.
                                        </p>
                                    )}
                                </div>

                                <div>
                                    <label
                                        htmlFor="count"
                                        className="block text-sm font-semibold text-gray-700 mb-2"
                                    >
                                        {mode === 'cards'
                                            ? 'Numero di cartelle'
                                            : 'Numero di fogli'}
                                    </label>
                                    <input
                                        id="count"
                                        type="number"
                                        min={LIMITS[mode].min}
                                        max={LIMITS[mode].max}
                                        value={countInput}
                                        onChange={(e) => {
                                            setCountInput(e.target.value);
                                            const n = parseInt(e.target.value, 10);
                                            if (
                                                !Number.isNaN(n) &&
                                                n >= LIMITS[mode].min &&
                                                n <= LIMITS[mode].max
                                            ) {
                                                setCount(n);
                                            }
                                        }}
                                        onBlur={() => {
                                            setCountInput(String(count));
                                        }}
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#93032e]"
                                    />
                                    <p className="text-xs text-gray-500 mt-1">
                                        Massimo {LIMITS[mode].max}
                                    </p>
                                </div>

                                <div>
                                    <label
                                        htmlFor="text"
                                        className="block text-sm font-semibold text-gray-700 mb-2"
                                    >
                                        Testo (opzionale)
                                    </label>
                                    <input
                                        id="text"
                                        type="text"
                                        value={text}
                                        maxLength={TEXT_MAX_LENGTH}
                                        onChange={(e) => setText(e.target.value)}
                                        placeholder="es. Estrazione X"
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#93032e]"
                                    />
                                    <p className="text-xs text-gray-500 mt-1">
                                        {text.length}/{TEXT_MAX_LENGTH} caratteri
                                    </p>
                                </div>

                                <button
                                    type="button"
                                    onClick={handleDownload}
                                    disabled={downloading}
                                    className="w-full bg-[#93032e] hover:bg-[#6e0222] disabled:opacity-60 text-white font-bold py-3 px-4 rounded-lg transition-all shadow-lg"
                                >
                                    {downloading ? 'Creazione PDF…' : 'Scarica PDF'}
                                </button>
                            </div>
                        </div>

                        <div className="hidden md:block lg:col-span-2">
                            {preview?.mode === mode && (
                                <div className="flex flex-col items-center gap-6">
                                    <p className="text-white font-semibold">Anteprima</p>

                                    {mode === 'cards' ? (
                                        <div className="w-full max-w-[540px]">
                                            <Stack>
                                                <Card
                                                    numbers={preview.unit[0]}
                                                    text={cardLabel(mode, text, 0, 0)}
                                                />
                                            </Stack>
                                        </div>
                                    ) : (
                                        <div className="w-full max-w-[600px]">
                                            <Stack>
                                                <div className="grid grid-cols-2 gap-3 border-2 border-black bg-white p-3">
                                                    {preview.unit.map((board, b) => (
                                                        <Card
                                                            key={b}
                                                            numbers={board}
                                                            text={cardLabel(mode, text, 0, b)}
                                                        />
                                                    ))}
                                                </div>
                                            </Stack>
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>
                    </div>
                </section>
            </main>
        </>
    );
}
