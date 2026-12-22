import { GameIcon, CardsIcon } from '@/components/ui/game-icon/game-icon';
import { Option } from '@/components/ui/options/option';

export default function Home() {
    return (
        <main className="flex-1 bg-gradient-to-br from-[#93032e] via-[#6e0222] to-[#3f0116]">
            {/* Hero Section */}
            <section className="max-w-7xl mx-auto px-6 py-20">
                <div className="text-center mb-16">
                    <h2 className="text-6xl font-bold text-white mb-4">Benvenuto a Tombola</h2>
                    <p className="text-xl text-blue-100 max-w-2xl mx-auto">
                        Gioca a Tombola online o crea e stampa schede personalizzate per il tuo
                        evento
                    </p>
                </div>

                {/* Main Options */}
                <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                    <Option
                        href="/boards"
                        icon={<CardsIcon />}
                        title="Crea Schede"
                        description="Genera e personalizza schede per la tombola. Scaricale in PDF."
                        cta="Vai alla sezione Schede"
                    />
                    <Option
                        href="/game"
                        icon={<GameIcon />}
                        title="Gioca Online"
                        description="Estrai i numeri della tombola in tempo reale. Perfetto per giocare con amici e famiglia online."
                        cta="Inizia a giocare"
                    />
                </div>
            </section>
        </main>
    );
}
