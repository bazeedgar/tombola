/** The state of the suspense animation that precedes a reveal. */
export interface Spin {
    /** What the reel shows in turn: the previous number first, the drawn one last. */
    numbers: (number | null)[];
    /** Index of the number currently in the reel window. */
    step: number;
}

const REEL_LENGTH = 16;
const ALL_NUMBERS = Array.from({ length: 90 }, (_, i) => i + 1);

const pick = (numbers: number[]) => numbers[Math.floor(Math.random() * numbers.length)];

export function createSpin(target: number, drawn: number[]): Spin {
    // Only numbers still in the bag flash by.
    const pool = ALL_NUMBERS.filter((n) => !drawn.includes(n));
    const shuffled: number[] = [];

    // The last number in the bag leaves nothing to shuffle through.
    if (pool.length > 1) {
        // A varying length, so that counting the steps doesn't tell where the reel will stop.
        const length = REEL_LENGTH + Math.floor(Math.random() * 3);
        // Filled from the target backwards, so that neighbours always differ.
        let next = target;
        while (shuffled.length < length - 1) {
            next = pick(pool.filter((n) => n !== next));
            shuffled.unshift(next);
        }
    }

    return { numbers: [drawn.at(-1) ?? null, ...shuffled, target], step: 0 };
}

/** The number to light up on the tabellone while the reel turns. */
export function spotlightOf({ numbers, step }: Spin): number | null {
    // It holds back during the final tip, so the board doesn't reveal the target before the reel does.
    const index = Math.min(step, numbers.length - 2);
    return index > 0 ? numbers[index] : null;
}

export function stepDuration({ numbers }: Spin, step: number): number {
    const last = numbers.length - 1;
    if (step === 0) return 40;
    // The final, hesitant tip at the end
    if (step === last) return 750;
    return 60 + 340 * (step / (last - 1)) ** 3;
}
