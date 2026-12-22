'use client';

import { useEffect, useRef, useState } from 'react';
import TombolaGame from '@/lib/tombola/game';
import { neapolitan_smorfia, sicilian_smorfia } from '@/lib/tombola/smorfia';
import { ExtractedNumbers } from '@/components/ui/extracted-numbers/extracted-numbers';
import { GameControls } from '@/components/ui/game-controls/game-controls';
import { LargeNumberDisplay } from '@/components/ui/large-number-display/large-number-display';
import {
    Tabellone,
    TabelloneCounter,
    TabelloneProgress,
} from '@/components/ui/tabellone/tabellone';
import SmorfiaSelector, { SmorfiaType } from '@/components/ui/smorfia-selector/smorfia-selector';

const MIN_INTERVAL_SECONDS = 1;
const MAX_INTERVAL_SECONDS = 300;
const DEFAULT_INTERVAL_SECONDS = 5;

const clampInterval = (seconds: number) =>
    Math.min(MAX_INTERVAL_SECONDS, Math.max(MIN_INTERVAL_SECONDS, Math.round(seconds)));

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
    const [intervalSeconds, setIntervalSeconds] = useState(DEFAULT_INTERVAL_SECONDS);
    // Raw text of the field, so it can be emptied while typing.
    const [intervalInput, setIntervalInput] = useState(String(DEFAULT_INTERVAL_SECONDS));
    const extractRef = useRef<() => void>(() => {});

    const applyInterval = (seconds: number) => {
        const next = clampInterval(seconds);
        setIntervalSeconds(next);
        setIntervalInput(String(next));
    };

    const handleIntervalChange = (value: string) => {
        setIntervalInput(value);
        const seconds = Number(value);
        if (value !== '' && clampInterval(seconds) === seconds) setIntervalSeconds(seconds);
    };

    const handleIntervalBlur = () => {
        applyInterval(intervalInput === '' ? intervalSeconds : Number(intervalInput));
    };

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

    // Keeps the timer calling the latest handler, which closes over the current extracted numbers.
    useEffect(() => {
        extractRef.current = handleExtractNumber;
    });

    // Restarts after every draw (manual ones too), so it stays in step with the countdown.
    useEffect(() => {
        if (!autoRunning) return;
        const id = setTimeout(() => extractRef.current(), intervalSeconds * 1000);
        return () => clearTimeout(id);
    }, [autoRunning, intervalSeconds, extractedNumbers.length]);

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
        <main className="flex-1 bg-stage">
            <h1 className="sr-only">Gioca a Tombola</h1>

            {/* Mobile: number, tabellone, history, then controls stuck to the bottom of the screen. */}
            <div className="max-w-7xl mx-auto flex flex-col gap-3 px-3 pt-3 lg:grid lg:grid-cols-[minmax(0,1fr)_22rem] lg:grid-rows-[auto_1fr] lg:gap-x-5 lg:gap-y-4 lg:px-6 lg:py-5">
                <div className="lg:col-start-2 lg:row-start-1">
                    <LargeNumberDisplay
                        number={lastNumber}
                        smorfia={lastNumber !== null ? getSmorfia(lastNumber) : undefined}
                        countdown={
                            autoRunning
                                ? {
                                      seconds: intervalSeconds,
                                      key: `${extractedNumbers.length}-${intervalSeconds}`,
                                  }
                                : undefined
                        }
                        header={<SmorfiaSelector value={smorfiaType} onChange={setSmorfiaType} />}
                    />
                </div>

                <div className="flex flex-col gap-3 lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:gap-4 lg:self-start">
                    <section className="panel p-3 lg:p-5">
                        <div className="mb-2 flex items-baseline justify-between">
                            <h2 className="font-display text-xl font-bold lg:text-2xl">
                                Tabellone
                            </h2>
                            <TabelloneCounter extracted={extractedNumbers.length} />
                        </div>

                        <TabelloneProgress extracted={extractedNumbers.length} />

                        <Tabellone extractedNumbers={extractedNumbers} lastNumber={lastNumber} />
                    </section>

                    <ExtractedNumbers numbers={extractedNumbers} />
                </div>

                <div className="sticky bottom-0 z-20 -mx-3 lg:static lg:col-start-2 lg:row-start-2 lg:mx-0 lg:self-start">
                    <GameControls
                        onExtract={handleExtractNumber}
                        onReset={handleResetGame}
                        onToggleAuto={() => setAutoRunning(!autoRunning)}
                        autoRunning={autoRunning}
                        finished={gameFinished}
                        interval={{
                            value: intervalInput,
                            min: MIN_INTERVAL_SECONDS,
                            max: MAX_INTERVAL_SECONDS,
                            onChange: handleIntervalChange,
                            onBlur: handleIntervalBlur,
                            onStep: (delta) => applyInterval(intervalSeconds + delta),
                        }}
                    />
                </div>
            </div>
        </main>
    );
}
