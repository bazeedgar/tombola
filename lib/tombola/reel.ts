/** The state of the suspense animation that precedes a reveal. */
export interface Spin {
    /** What the reel shows in turn: the previous number first, the drawn one last. */
    numbers: (number | null)[];
    /** Index of the number currently in the reel window. */
    step: number;
}

const REEL_LENGTH = 16;
/** The reel repeats itself when fewer numbers than this can still come out. */
const MIN_POOL_SIZE = 6;

export function createSpin(target: number, drawn: number[]): Spin {
    const all = Array.from({ length: 90 }, (_, i) => i + 1).filter((n) => n !== target);
    const remaining = all.filter((n) => !drawn.includes(n));
    // Only numbers that can still come out flash by, as long as there are enough of them.
    const pool = remaining.length < MIN_POOL_SIZE ? all : remaining;

    const numbers: (number | null)[] = [drawn.at(-1) ?? null];
    while (numbers.length < REEL_LENGTH) {
        const next = pool[Math.floor(Math.random() * pool.length)];
        if (next !== numbers.at(-1)) numbers.push(next);
    }
    numbers.push(target);
    return { numbers, step: 0 };
}

export function stepDuration({ numbers }: Spin, step: number): number {
    const last = numbers.length - 1;
    if (step === 0) return 40;
    // The final, hesitant tip at the end
    if (step === last) return 750;
    return 60 + 340 * (step / (last - 1)) ** 3;
}
