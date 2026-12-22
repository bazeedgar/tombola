import { GameIcon, CardsIcon } from '@/components/ui/game-icon/game-icon';
import { Option } from '@/components/ui/options/option';

export default function Home() {
    return (
        <main className="flex flex-1 items-center bg-stage">
            {/* Hero Section */}
            <section className="w-full max-w-7xl mx-auto px-4 py-10 lg:px-6 lg:py-16">
                <div className="mb-8 text-center lg:mb-14">
                    <h2 className="mb-4 font-display text-4xl font-bold tracking-tight text-balance text-cream sm:text-6xl">
                        Benvenuto a <span className="text-gold italic">Tombola</span>
                    </h2>
                    <p className="mx-auto max-w-xl text-base text-balance text-cream/65 sm:text-lg">
                        Gioca a Tombola online o crea e stampa schede personalizzate per il tuo
                        evento
                    </p>
                </div>

                {/* Main Options */}
                <div className="grid md:grid-cols-2 gap-4 lg:gap-6 max-w-4xl mx-auto">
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
