import { type ReactNode } from 'react';
import { NumberToken } from '@/components/ui/number-token/number-token';
import { type Spin } from '@/lib/tombola/reel';

interface LargeNumberDisplayProps {
    number: number | null;
    smorfia?: { text: string; translation: string };
    /** The numbers extracted just before this one, oldest first. */
    previous?: number[];
    /** Set while the next number is being revealed. */
    spin?: Spin | null;
    /** Set while the automatic extraction runs. A new key restarts the countdown. */
    countdown?: { seconds: number; key: string };
    /** Content shown at the top of the panel, e.g. the dialect selector. */
    header?: ReactNode;
}

export function LargeNumberDisplay({
    number,
    smorfia,
    previous = [],
    spin,
    countdown,
    header,
}: LargeNumberDisplayProps) {
    return (
        <div className="panel flex flex-col p-3 lg:h-full lg:p-4">
            {header}
            {/* On desktop the token and saying scale with the height left in the sidebar. */}
            <div className="mt-3 lg:min-h-0 lg:flex-1 lg:[container-type:size]">
                <div
                    aria-live="polite"
                    className="flex items-center gap-4 [--token:6rem] sm:[--token:8rem] lg:h-full lg:flex-col lg:justify-center lg:gap-[min(1.25rem,3cqh)] lg:text-center lg:[--token:min(48cqh,72cqw,15rem)]"
                >
                    <NumberToken number={number} spin={spin} countdown={countdown} />

                    {/* A minimum height keeps the token still when the saying appears. */}
                    <div className="flex min-h-28 min-w-0 flex-1 flex-col justify-center lg:min-h-[min(9rem,32cqh)] lg:flex-none">
                        {spin ? (
                            <p className="animate-pulse font-display text-xl text-gold-light italic lg:text-2xl">
                                Chi uscirà?
                            </p>
                        ) : number !== null ? (
                            <div key={number}>
                                <p className="animate-rise font-display text-xl leading-snug font-semibold text-balance text-cream italic [animation-delay:200ms] motion-reduce:animate-none lg:text-[length:clamp(1.25rem,5.5cqh,2rem)]">
                                    {smorfia?.text}
                                </p>
                                <p className="mt-1 animate-rise text-sm text-balance text-cream/55 [animation-delay:500ms] motion-reduce:animate-none lg:text-base">
                                    {smorfia?.translation}
                                </p>
                            </div>
                        ) : (
                            <p className="text-base text-balance text-cream/55">
                                Premi &quot;Estrai Numero&quot; per iniziare
                            </p>
                        )}
                        {previous.length > 0 && (
                            <p className="mt-2 flex items-center gap-1.5 text-xs text-cream/40 lg:justify-center">
                                Prima
                                {previous.map((num) => (
                                    <span
                                        key={num}
                                        className="flex size-6 items-center justify-center rounded-full border border-cream/15 font-bold text-cream/70 tabular-nums"
                                    >
                                        {num}
                                    </span>
                                ))}
                            </p>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
