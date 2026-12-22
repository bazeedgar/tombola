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

const LABEL = 'mb-2 block text-sm font-semibold text-cream/80';
const HINT = 'mt-1.5 text-xs text-cream/45';
const FIELD =
    'w-full rounded-xl border border-cream/10 bg-black/35 px-4 py-2.5 text-base text-cream outline-none transition-colors placeholder:text-cream/30 focus:border-gold/70';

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
            <main className="flex-1 bg-stage">
                <section className="max-w-7xl mx-auto px-3 py-6 lg:px-6 lg:py-10">
                    <h2 className="mb-6 font-display text-3xl font-bold tracking-tight lg:text-4xl">
                        Crea le tue <span className="text-gold italic">Cartelle</span>
                    </h2>

                    <div className="grid lg:grid-cols-3 gap-5">
                        <div className="lg:col-span-1">
                            <div className="panel sticky top-6 space-y-5 p-5 lg:p-6">
                                <h3 className="font-display text-xl font-bold">
                                    Personalizzazione
                                </h3>

                                <div>
                                    <span className={LABEL}>Tipo</span>
                                    <div className="grid grid-cols-2 gap-1 rounded-full border border-cream/10 bg-black/35 p-1">
                                        {(['cards', 'sheets'] as const).map((value) => (
                                            <button
                                                key={value}
                                                type="button"
                                                aria-pressed={mode === value}
                                                onClick={() => handleModeChange(value)}
                                                className={`cursor-pointer rounded-full px-3 py-2 text-sm font-semibold transition-colors ${
                                                    mode === value
                                                        ? 'bg-cream text-ink shadow-lg'
                                                        : 'text-cream/60 hover:text-cream'
                                                }`}
                                            >
                                                {value === 'cards'
                                                    ? 'Cartelle singole'
                                                    : 'Fogli da 6'}
                                            </button>
                                        ))}
                                    </div>
                                    <p className={HINT}>
                                        {mode === 'sheets'
                                            ? 'Ogni foglio contiene tutti i numeri da 1 a 90.'
                                            : '12 cartelle per foglio.'}
                                    </p>
                                </div>

                                <div>
                                    <label htmlFor="count" className={LABEL}>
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
                                        className={FIELD}
                                    />
                                    <p className={HINT}>Massimo {LIMITS[mode].max}</p>
                                </div>

                                <div>
                                    <label htmlFor="text" className={LABEL}>
                                        Testo (opzionale)
                                    </label>
                                    <input
                                        id="text"
                                        type="text"
                                        value={text}
                                        maxLength={TEXT_MAX_LENGTH}
                                        onChange={(e) => setText(e.target.value)}
                                        placeholder="es. Estrazione X"
                                        className={FIELD}
                                    />
                                    <p className={HINT}>
                                        {text.length}/{TEXT_MAX_LENGTH} caratteri
                                    </p>
                                </div>

                                <button
                                    type="button"
                                    onClick={handleDownload}
                                    disabled={downloading}
                                    className="w-full cursor-pointer rounded-2xl bg-gradient-to-b from-gold-light to-gold px-4 py-3 text-lg font-bold text-ink shadow-[0_8px_24px_-8px_rgb(226_177_90/0.6)] transition hover:brightness-110 active:scale-[0.98] disabled:opacity-50"
                                >
                                    {downloading ? 'Creazione PDF…' : 'Scarica PDF'}
                                </button>
                            </div>
                        </div>

                        <div className="hidden md:block lg:col-span-2">
                            {preview?.mode === mode && (
                                <div className="panel flex animate-rise flex-col items-center gap-6 overflow-hidden px-8 pt-5 pb-12 motion-reduce:animate-none">
                                    <p className="self-start text-xs font-semibold tracking-widest text-cream/45 uppercase">
                                        Anteprima
                                    </p>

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
