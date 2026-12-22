/**
 * Tabellone is the table used in the game of Tombola to display all the numbers.
 *
 * It has 9 rows of 10 numbers: row 1 holds 1-10, row 2 holds 11-20, and so on up to 90.
 * The numbers are grouped into its six 5×3 cartelle.
 */

interface TabelloneProps {
    extractedNumbers?: number[];
    lastNumber?: number | null;
}

const TOTAL_NUMBERS = 90;

// Two cartelle side by side, three deep: 1-5/11-15/21-25, then 6-10/16-20/26-30, and so on.
const BLOCKS = Array.from({ length: 6 }, (_, block) => {
    const firstRow = Math.floor(block / 2) * 3;
    const firstColumn = (block % 2) * 5;
    return Array.from(
        { length: 15 },
        (_, i) => (firstRow + Math.floor(i / 5)) * 10 + firstColumn + (i % 5) + 1
    );
});

interface TabelloneCounterProps {
    extracted: number;
}

export function TabelloneCounter({ extracted }: TabelloneCounterProps) {
    return (
        <p className="text-sm text-cream/50 tabular-nums">
            <span className="font-display text-xl font-bold text-gold-light">{extracted}</span> /{' '}
            {TOTAL_NUMBERS} estratti
        </p>
    );
}

interface TabelloneProgressProps {
    extracted: number;
}

export function TabelloneProgress({ extracted }: TabelloneProgressProps) {
    return (
        <div className="mb-3 h-1 w-full overflow-hidden rounded-full bg-cream/10">
            <div
                className="h-full rounded-full bg-gradient-to-r from-gold to-gold-light transition-all duration-500"
                style={{ width: `${(extracted / TOTAL_NUMBERS) * 100}%` }}
            />
        </div>
    );
}

export function Tabellone({ extractedNumbers = [], lastNumber = null }: TabelloneProps) {
    const extractedSet = new Set(extractedNumbers);

    const cellClassName = (num: number) => {
        if (num === lastNumber) {
            return 'z-10 animate-pop bg-crimson text-white ring-2 ring-gold-light shadow-[0_0_24px_rgb(246_217_149/0.45)] motion-reduce:animate-none';
        }
        if (extractedSet.has(num)) {
            return 'bg-gradient-to-b from-gold-light to-gold text-ink shadow-md';
        }
        return 'bg-cream/[0.045] text-cream/35';
    };

    return (
        <div className="grid grid-cols-2 gap-2 lg:gap-3">
            {BLOCKS.map((block) => (
                <div key={block[0]} className="grid grid-cols-5 gap-1 lg:gap-1.5">
                    {block.map((num) => (
                        <div
                            key={num}
                            // On desktop the cells follow the viewport height so the whole board stays visible.
                            className={`relative flex h-7 items-center justify-center rounded-md text-sm font-bold tabular-nums transition-colors duration-500 sm:h-11 sm:text-lg lg:h-[clamp(2rem,calc((100dvh-17rem)/9),4.25rem)] lg:rounded-xl lg:text-xl ${cellClassName(num)}`}
                        >
                            {num}
                        </div>
                    ))}
                </div>
            ))}
        </div>
    );
}
