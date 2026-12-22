'use client';

import { useEffect, useRef, useState } from 'react';
import TombolaGame from '@/lib/tombola/game';
import { neapolitan_smorfia, sicilian_smorfia } from '@/lib/tombola/smorfia';
import { ExtractedNumbers } from '@/components/ui/extracted-numbers/extracted-numbers';
import {
    Tabellone,
    TabelloneCounter,
    TabelloneProgress,
} from '@/components/ui/tabellone/tabellone';
import SmorfiaSelector, { SmorfiaType } from '@/components/ui/smorfia-selector/smorfia-selector';

const MIN_INTERVAL_SECONDS = 1;
const MAX_INTERVAL_SECONDS = 300;
const DEFAULT_INTERVAL_SECONDS = 5;

type SmorfiaEntry = {
    text: string;
    translation: string;
};

type SmorfiaDict = Record<number, SmorfiaEntry>;

export default function GamePage() {
    // The game is created on first use (event handlers), never during render or prerendering,
    // because the shuffle is random.
    const gameRef = useRef<TombolaGame | null>(null);
    const [extractedNumbers, setExtractedNumbers] = useState<number[]>([]);
    const [lastNumber, setLastNumber] = useState<number | null>(null);
    const [gameFinished, setGameFinished] = useState(false);
    const [smorfiaType, setSmorfiaType] = useState<SmorfiaType>('neapolitan');
    const [autoRunning, setAutoRunning] = useState(false);
    const [intervalInput, setIntervalInput] = useState(String(DEFAULT_INTERVAL_SECONDS));
    const extractRef = useRef<() => void>(() => {});

    const intervalSeconds = Math.min(
        MAX_INTERVAL_SECONDS,
        Math.max(MIN_INTERVAL_SECONDS, Number(intervalInput) || MIN_INTERVAL_SECONDS)
    );

    const handleExtractNumber = () => {
        gameRef.current ??= new TombolaGame();
        const game = gameRef.current;
        const number = game.extractNumber();
        if (number !== null) {
            setLastNumber(number);
            setExtractedNumbers([...extractedNumbers, number]);

            if (game.finished()) {
                setGameFinished(true);
                setAutoRunning(false);
            }
        } else {
            setAutoRunning(false);
        }
    };

    // Keeps the interval calling the latest handler, which closes over the current extracted numbers.
    useEffect(() => {
        extractRef.current = handleExtractNumber;
    });

    useEffect(() => {
        if (!autoRunning) return;
        const id = setInterval(() => extractRef.current(), intervalSeconds * 1000);
        return () => clearInterval(id);
    }, [autoRunning, intervalSeconds]);

    const handleResetGame = () => {
        gameRef.current = new TombolaGame();
        setExtractedNumbers([]);
        setLastNumber(null);
        setGameFinished(false);
        setAutoRunning(false);
    };

    const getSmorfia = (num: number) => {
        const smorfia = (
            smorfiaType === 'neapolitan' ? neapolitan_smorfia : sicilian_smorfia
        ) as SmorfiaDict;
        return smorfia[num];
    };

    return (
        <main className="flex-1 bg-gradient-to-br from-[#93032e] via-[#6e0222] to-[#3f0116]">
            <section className="max-w-7xl mx-auto px-6 py-12">
                <ExtractedNumbers numbers={extractedNumbers} />

                <div className="grid lg:grid-cols-3 gap-8">
                    {/* Main Game Area */}
                    <div className="lg:col-span-1">
                        {/* Large Number Display */}
                        <div className="bg-white rounded-2xl shadow-2xl p-12 mb-8">
                            <div className="text-center">
                                {lastNumber !== null ? (
                                    <>
                                        <div className="text-8xl font-bold text-purple-600 mb-4">
                                            {lastNumber}
                                        </div>
                                        <div className="bg-purple-100 rounded-lg p-6 mb-6">
                                            <p className="text-2xl font-semibold text-gray-800 mb-2">
                                                {getSmorfia(lastNumber)?.text}
                                            </p>
                                            <p className="text-lg text-gray-600">
                                                {getSmorfia(lastNumber)?.translation}
                                            </p>
                                        </div>
                                    </>
                                ) : (
                                    <div className="text-5xl text-gray-400 py-12">
                                        Premi &quot;Estrai Numero&quot; per iniziare
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Control Buttons */}
                        <div className="flex gap-4 mb-8">
                            <button
                                onClick={handleExtractNumber}
                                disabled={gameFinished}
                                className="flex-1 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 disabled:from-gray-400 disabled:to-gray-500 text-white font-bold py-4 px-6 rounded-lg text-xl transition-all shadow-lg hover:shadow-xl disabled:cursor-not-allowed"
                            >
                                🎲 Estrai Numero
                            </button>
                            <button
                                onClick={handleResetGame}
                                className="bg-orange-600 hover:bg-orange-700 text-white font-bold py-4 px-6 rounded-lg transition-all shadow-lg hover:shadow-xl"
                            >
                                🔄 Nuovo Gioco
                            </button>
                        </div>

                        {/* Automatic Extraction */}
                        <div className="bg-white bg-opacity-10 backdrop-blur rounded-xl p-6 mb-8 flex flex-wrap items-end gap-4">
                            <label className="flex flex-col gap-2 text-white font-semibold">
                                Secondi tra un&apos;estrazione
                                <input
                                    type="number"
                                    min={MIN_INTERVAL_SECONDS}
                                    max={MAX_INTERVAL_SECONDS}
                                    value={intervalInput}
                                    onChange={(e) => setIntervalInput(e.target.value)}
                                    onBlur={() => setIntervalInput(String(intervalSeconds))}
                                    className="w-28 rounded-lg px-3 py-2 text-gray-800"
                                />
                            </label>
                            <button
                                onClick={() => setAutoRunning(!autoRunning)}
                                disabled={gameFinished}
                                className={`flex-1 font-bold py-2 px-6 rounded-lg transition-all shadow-lg disabled:bg-gray-400 disabled:cursor-not-allowed ${
                                    autoRunning
                                        ? 'bg-red-600 hover:bg-red-700 text-white'
                                        : 'bg-white hover:bg-gray-100 text-gray-800'
                                }`}
                            >
                                {autoRunning ? '⏸ Ferma automatica' : '▶️ Estrazione automatica'}
                            </button>
                        </div>

                        <div className="mb-8">
                            <SmorfiaSelector value={smorfiaType} onChange={setSmorfiaType} />
                        </div>

                        {/* Status */}
                        {gameFinished && (
                            <div className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white rounded-xl p-6 shadow-lg">
                                <p className="text-2xl font-bold text-center">
                                    🎉 Gioco Finito! Tutti i numeri sono stati estratti.
                                </p>
                            </div>
                        )}
                    </div>

                    {/* Tabellone with extracted numbers */}
                    <div className="lg:col-span-2 lg:order-first">
                        <div className="bg-white rounded-xl shadow-lg p-6 sticky top-6">
                            <div className="flex items-baseline justify-between mb-4">
                                <h3 className="text-2xl font-bold text-gray-800">Tabellone</h3>
                                <TabelloneCounter extracted={extractedNumbers.length} />
                            </div>

                            <TabelloneProgress extracted={extractedNumbers.length} />

                            <Tabellone
                                extractedNumbers={extractedNumbers}
                                lastNumber={lastNumber}
                            />
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
}
