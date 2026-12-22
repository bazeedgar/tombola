import { type ReactNode, useEffect, useState } from 'react';

interface LargeNumberDisplayProps {
    number: number | null;
    smorfia?: { text: string; translation: string };
    /** Set while the automatic extraction runs. A new key restarts the countdown. */
    countdown?: { seconds: number; key: string };
    /** Content shown at the top of the panel, e.g. the dialect selector. */
    header?: ReactNode;
}

function Countdown({ seconds }: { seconds: number }) {
    const [remaining, setRemaining] = useState(seconds);

    useEffect(() => {
        const id = setInterval(() => setRemaining((value) => Math.max(value - 1, 0)), 1000);
        return () => clearInterval(id);
    }, []);

    return (
        <>
            <svg
                viewBox="0 0 100 100"
                className="absolute inset-0 size-full -rotate-90"
                aria-hidden="true"
            >
                <circle
                    cx="50"
                    cy="50"
                    r="48"
                    fill="none"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    pathLength="100"
                    strokeDasharray="100"
                    className="animate-countdown stroke-gold-light"
                    style={{ animationDuration: `${seconds}s` }}
                />
            </svg>
            <span
                role="timer"
                className="absolute -bottom-1 left-1/2 z-10 -translate-x-1/2 rounded-full border border-gold/60 bg-ink px-2.5 py-0.5 text-xs font-bold text-gold-light tabular-nums lg:text-sm"
            >
                {remaining}s
            </span>
        </>
    );
}

export function LargeNumberDisplay({
    number,
    smorfia,
    countdown,
    header,
}: LargeNumberDisplayProps) {
    return (
        <div className="panel p-3 lg:p-4">
            {header}
            <div
                aria-live="polite"
                className="mt-3 flex items-center gap-4 lg:mt-4 lg:flex-col lg:gap-3 lg:text-center"
            >
                {/* On desktop the token shrinks on short screens so the controls stay visible. */}
                <div className="relative size-24 shrink-0 sm:size-32 lg:size-[clamp(7rem,calc(100dvh-33rem),11rem)]">
                    <div className="absolute inset-0 rounded-full border-[3px] border-cream/10" />
                    {countdown && <Countdown key={countdown.key} seconds={countdown.seconds} />}
                    {/* The token is re-mounted for every number, so it animates in each time. */}
                    <div
                        key={number ?? 'empty'}
                        className="absolute inset-2 flex animate-token items-center justify-center rounded-full bg-gradient-to-br from-white via-cream to-[#dfd0ae] shadow-[0_12px_32px_rgb(0_0_0/0.5)] motion-reduce:animate-none"
                    >
                        <div className="flex size-[82%] items-center justify-center rounded-full border-[3px] border-crimson/80">
                            <span className="font-display text-4xl font-bold text-ink tabular-nums sm:text-5xl lg:text-[clamp(3rem,calc((100dvh-33rem)*0.4),4.5rem)]">
                                {number ?? '?'}
                            </span>
                        </div>
                    </div>
                </div>

                <div
                    key={number ?? 'empty'}
                    className="flex min-h-20 min-w-0 flex-1 animate-rise flex-col justify-center motion-reduce:animate-none lg:min-h-24 lg:flex-none"
                >
                    {number !== null ? (
                        <>
                            <p className="font-display text-xl leading-snug font-semibold text-balance text-cream italic lg:text-2xl">
                                {smorfia?.text}
                            </p>
                            <p className="mt-1.5 text-sm text-balance text-cream/55 lg:text-base">
                                {smorfia?.translation}
                            </p>
                        </>
                    ) : (
                        <p className="text-base text-balance text-cream/55">
                            Premi &quot;Estrai Numero&quot; per iniziare
                        </p>
                    )}
                </div>
            </div>
        </div>
    );
}
