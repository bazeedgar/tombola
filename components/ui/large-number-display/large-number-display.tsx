interface LargeNumberDisplayProps {
    number: number | null;
    smorfia?: { text: string; translation: string };
}

export function LargeNumberDisplay({ number, smorfia }: LargeNumberDisplayProps) {
    return (
        <div className="bg-white rounded-2xl shadow-2xl p-12 mb-8">
            <div className="text-center">
                {number !== null ? (
                    <>
                        <div className="text-8xl font-bold text-purple-600 mb-4">{number}</div>
                        <div className="bg-purple-100 rounded-lg p-6 mb-6">
                            <p className="text-2xl font-semibold text-gray-800 mb-2">
                                {smorfia?.text}
                            </p>
                            <p className="text-lg text-gray-600">{smorfia?.translation}</p>
                        </div>
                    </>
                ) : (
                    <div className="text-5xl text-gray-400 py-12">
                        Premi &quot;Estrai Numero&quot; per iniziare
                    </div>
                )}
            </div>
        </div>
    );
}
