import Footer from '@/components/ui/footer/footer';
import Link from 'next/link';

export default function Home() {
    return (
        <main className="min-h-screen bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600">
            {/* Navigation */}
            <nav className="bg-white bg-opacity-10 backdrop-blur-md text-white py-4 px-6">
                <div className="max-w-7xl mx-auto flex justify-between items-center">
                    <h1 className="text-3xl font-bold">🎰 Tombola</h1>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="max-w-7xl mx-auto px-6 py-20">
                <div className="text-center mb-16">
                    <h2 className="text-6xl font-bold text-white mb-4">Benvenuto a Tombola</h2>
                    <p className="text-xl text-blue-100 max-w-2xl mx-auto">
                        Gioca a Tombola online o crea e stampa cartelle personalizzate per il tuo
                        evento
                    </p>
                </div>

                {/* Main Options */}
                <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                    {/* Boards Option */}
                    <Link href="/boards">
                        <div className="bg-white rounded-2xl shadow-2xl p-8 hover:shadow-3xl transition-all hover:scale-105 cursor-pointer h-full flex flex-col justify-center">
                            <div className="text-5xl mb-4">📋</div>
                            <h3 className="text-3xl font-bold text-gray-800 mb-3">Crea Cartelle</h3>
                            <p className="text-gray-600 mb-6 flex-grow">
                                Genera e personalizza cartelle di tombola. Scarica in PDF, stampa
                                direttamente dal tuo browser. Personalizza con loghi e ID gioco.
                            </p>
                            <div className="flex items-center text-purple-600 font-semibold">
                                Vai alla sezione Cartelle
                                <span className="ml-2">→</span>
                            </div>
                        </div>
                    </Link>

                    {/* Game Option */}
                    <Link href="/game">
                        <div className="bg-white rounded-2xl shadow-2xl p-8 hover:shadow-3xl transition-all hover:scale-105 cursor-pointer h-full flex flex-col justify-center">
                            <div className="text-5xl mb-4">🎲</div>
                            <h3 className="text-3xl font-bold text-gray-800 mb-3">Gioca Online</h3>
                            <p className="text-gray-600 mb-6 flex-grow">
                                Estrai i numeri della tombola in tempo reale. Perfetto per giocare
                                con amici e famiglia online.
                            </p>
                            <div className="flex items-center text-purple-600 font-semibold">
                                Inizia a giocare
                                <span className="ml-2">→</span>
                            </div>
                        </div>
                    </Link>
                </div>

                {/* Features Section */}
                <div className="mt-20 grid md:grid-cols-3 gap-6 text-white">
                    <div className="bg-white bg-opacity-10 backdrop-blur rounded-lg p-6">
                        <div className="text-3xl mb-3">✨</div>
                        <h4 className="text-lg font-bold mb-2">Personalizzazione</h4>
                        <p className="text-sm text-blue-100">
                            Aggiungi loghi, ID gioco e personalizza le cartelle secondo le tue
                            esigenze
                        </p>
                    </div>
                    <div className="bg-white bg-opacity-10 backdrop-blur rounded-lg p-6">
                        <div className="text-3xl mb-3">🖨️</div>
                        <h4 className="text-lg font-bold mb-2">Stampa & PDF</h4>
                        <p className="text-sm text-blue-100">
                            Scarica in PDF o stampa direttamente dal browser con un clic
                        </p>
                    </div>
                    <div className="bg-white bg-opacity-10 backdrop-blur rounded-lg p-6">
                        <div className="text-3xl mb-3">🎯</div>
                        <h4 className="text-lg font-bold mb-2">Gioco Online</h4>
                        <p className="text-sm text-blue-100">
                            Estrai numeri in tempo reale per giocare con i tuoi amici
                        </p>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <Footer />
        </main>
    );
}
