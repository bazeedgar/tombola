'use client';

import Link from 'next/link';
import { useState } from 'react';
import { generateSheet } from '@/lib/tombola/boards';

export default function BoardsPage() {
    const [boardCount, setBoardCount] = useState(6);
    const [gameId, setGameId] = useState('TOMBOLA-001');
    const [logoUrl, setLogoUrl] = useState('');
    const [generated, setGenerated] = useState(false);

    const handleGenerateBoards = () => {
        // Generate a sheet
        const generator = generateSheet();
        generator.next(); // Generate a sheet
        setGenerated(true);
    };

    const handlePrint = () => {
        window.print();
    };

    const handleDownloadPdf = () => {
        // TODO: Implement PDF download functionality
        alert('PDF download coming soon!');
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
                <h2 className="text-4xl font-bold text-white mb-8">Crea Cartelle di Tombola</h2>

                <div className="grid lg:grid-cols-3 gap-8">
                    {/* Configuration Panel */}
                    <div className="lg:col-span-1">
                        <div className="bg-white rounded-xl shadow-lg p-6 sticky top-6">
                            <h3 className="text-2xl font-bold text-gray-800 mb-6">
                                Personalizzazione
                            </h3>

                            <div className="space-y-5">
                                {/* Game ID */}
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                                        ID Gioco
                                    </label>
                                    <input
                                        type="text"
                                        value={gameId}
                                        onChange={(e) => setGameId(e.target.value)}
                                        placeholder="es. TOMBOLA-001"
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                                    />
                                </div>

                                {/* Logo URL */}
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                                        URL Logo (opzionale)
                                    </label>
                                    <input
                                        type="url"
                                        value={logoUrl}
                                        onChange={(e) => setLogoUrl(e.target.value)}
                                        placeholder="https://example.com/logo.png"
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                                    />
                                </div>

                                {/* Board Count */}
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                                        Numero di Cartelle per Foglio: {boardCount}
                                    </label>
                                    <input
                                        type="range"
                                        min="1"
                                        max="6"
                                        value={boardCount}
                                        onChange={(e) => setBoardCount(parseInt(e.target.value))}
                                        className="w-full"
                                    />
                                </div>

                                {/* Generate Button */}
                                <button
                                    onClick={handleGenerateBoards}
                                    className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-bold py-3 px-4 rounded-lg transition-all shadow-lg hover:shadow-xl"
                                >
                                    ✨ Genera Cartelle
                                </button>

                                {/* Export Buttons */}
                                {generated && (
                                    <div className="pt-4 space-y-3 border-t border-gray-200">
                                        <button
                                            onClick={handlePrint}
                                            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg transition-all"
                                        >
                                            🖨️ Stampa
                                        </button>
                                        <button
                                            onClick={handleDownloadPdf}
                                            className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded-lg transition-all"
                                        >
                                            📥 Scarica PDF
                                        </button>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Preview Area */}
                    <div className="lg:col-span-2">
                        {!generated ? (
                            <div className="bg-white bg-opacity-20 backdrop-blur rounded-xl p-12 text-center">
                                <div className="text-6xl mb-4">📋</div>
                                <p className="text-xl text-white font-semibold">
                                    Configura le cartelle e clicca &quot;Genera Cartelle&quot; per
                                    iniziare
                                </p>
                            </div>
                        ) : (
                            <div className="space-y-6">
                                <div className="bg-white rounded-xl shadow-lg p-6">
                                    <h3 className="text-lg font-bold text-gray-800 mb-4">
                                        Anteprima Cartelle
                                    </h3>
                                    <div className="text-sm text-gray-600">
                                        <p>
                                            ID Gioco:{' '}
                                            <span className="font-semibold">{gameId}</span>
                                        </p>
                                        <p>
                                            Numero di fogli generati:{' '}
                                            <span className="font-semibold">1</span>
                                        </p>
                                    </div>
                                    <div className="mt-6 p-4 bg-gray-50 rounded border border-gray-200 max-h-96 overflow-y-auto">
                                        <p className="text-gray-600 text-sm">
                                            [Anteprima cartelle verranno visualizzate qui]
                                        </p>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </section>
        </main>
    );
}
