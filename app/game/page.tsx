'use client';

import Link from 'next/link';
import { useState } from 'react';
import TombolaGame from '@/lib/tombola/game';
import { neapolitan_smorfia, sicilian_smorfia } from '@/lib/tombola/smorfia';

type SmorfiaType = 'neapolitan' | 'sicilian';

type SmorfiaEntry = {
    text: string;
    translation: string;
};

type SmorfiaDict = Record<number, SmorfiaEntry>;

export default function GamePage() {
    const [game, setGame] = useState<TombolaGame>(() => new TombolaGame());
    const [extractedNumbers, setExtractedNumbers] = useState<number[]>([]);
    const [lastNumber, setLastNumber] = useState<number | null>(null);
    const [gameFinished, setGameFinished] = useState(false);
    const [smorfiaType, setSmorfiaType] = useState<SmorfiaType>('neapolitan');

    const handleExtractNumber = () => {
        const number = game.extractNumber();
        if (number !== null) {
            setLastNumber(number);
            setExtractedNumbers([...extractedNumbers, number]);

            if (game.finished()) {
                setGameFinished(true);
            }
        }
    };

    const handleResetGame = () => {
        setGame(new TombolaGame());
        setExtractedNumbers([]);
        setLastNumber(null);
        setGameFinished(false);
    };

    const getSmorfia = (num: number) => {
        const smorfia = (
            smorfiaType === 'neapolitan' ? neapolitan_smorfia : sicilian_smorfia
        ) as SmorfiaDict;
        return smorfia[num];
    };

    return (
        <main className="min-h-screen bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600">
            {/* Navigation */}
            <nav className="bg-white bg-opacity-10 backdrop-blur-md text-white py-4 px-6">
                <div className="max-w-7xl mx-auto flex justify-between items-center">
                    <Link href="/" className="text-2xl font-bold hover:text-blue-200">
                        🎰 Tombola
                    </Link>
                    <Link href="/" className="text-white hover:text-blue-200">
                        ← Indietro
                    </Link>
                </div>
            </nav>

            <section className="max-w-7xl mx-auto px-6 py-12">
                <h2 className="text-4xl font-bold text-white mb-8">🎲 Gioca a Tombola</h2>

                <div className="grid lg:grid-cols-3 gap-8">
                    {/* Main Game Area */}
                    <div className="lg:col-span-2">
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

                        {/* Smorfia Type Selector */}
                        <div className="bg-white bg-opacity-10 backdrop-blur rounded-xl p-6 mb-8">
                            <label className="text-white font-semibold block mb-3">
                                Dialetto Smorfia:
                            </label>
                            <div className="flex gap-4">
                                <button
                                    onClick={() => setSmorfiaType('neapolitan')}
                                    className={`flex-1 py-2 px-4 rounded-lg font-semibold transition-all ${
                                        smorfiaType === 'neapolitan'
                                            ? 'bg-purple-600 text-white'
                                            : 'bg-white text-gray-800 hover:bg-gray-100'
                                    }`}
                                >
                                    🇮🇹 Napoletana
                                </button>
                                <button
                                    onClick={() => setSmorfiaType('sicilian')}
                                    className={`flex-1 py-2 px-4 rounded-lg font-semibold transition-all ${
                                        smorfiaType === 'sicilian'
                                            ? 'bg-purple-600 text-white'
                                            : 'bg-white text-gray-800 hover:bg-gray-100'
                                    }`}
                                >
                                    🇸🇮 Siciliana
                                </button>
                            </div>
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

                    {/* Sidebar - Extracted Numbers */}
                    <div className="lg:col-span-1">
                        <div className="bg-white rounded-xl shadow-lg p-6 sticky top-6">
                            <h3 className="text-2xl font-bold text-gray-800 mb-4">
                                Numeri Estratti
                            </h3>
                            <p className="text-sm text-gray-600 mb-4">
                                {extractedNumbers.length} / 90
                            </p>

                            {/* Progress Bar */}
                            <div className="w-full bg-gray-200 rounded-full h-3 mb-6 overflow-hidden">
                                <div
                                    className="bg-gradient-to-r from-purple-600 to-pink-600 h-full transition-all"
                                    style={{
                                        width: `${(extractedNumbers.length / 90) * 100}%`,
                                    }}
                                />
                            </div>

                            {/* Numbers Grid */}
                            <div className="max-h-96 overflow-y-auto">
                                <div className="grid grid-cols-5 gap-2">
                                    {Array.from({ length: 90 }, (_, i) => i + 1).map((num) => (
                                        <div
                                            key={num}
                                            className={`flex items-center justify-center rounded-lg font-bold text-sm py-2 transition-all ${
                                                extractedNumbers.includes(num)
                                                    ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white scale-105'
                                                    : 'bg-gray-100 text-gray-700'
                                            } ${lastNumber === num ? 'ring-4 ring-yellow-400 scale-110' : ''}`}
                                        >
                                            {num}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
}
