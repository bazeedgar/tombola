/**
 * Tabellone is the table used in the game of Tombola to display all the numbers.
 *
 * It has 9 rows of 10 numbers: row 1 holds 1-10, row 2 holds 11-20, and so on up to 90.
 */

interface TabelloneProps {
    extractedNumbers?: number[];
    lastNumber?: number | null;
}

const NUMBERS = Array.from({ length: 90 }, (_, i) => i + 1);
const TOTAL_NUMBERS = NUMBERS.length;

interface TabelloneCounterProps {
    extracted: number;
}

export function TabelloneCounter({ extracted }: TabelloneCounterProps) {
    return (
        <p className="text-sm text-gray-600">
            {extracted} / {TOTAL_NUMBERS} estratti
        </p>
    );
}

interface TabelloneProgressProps {
    extracted: number;
}

export function TabelloneProgress({ extracted }: TabelloneProgressProps) {
    return (
        <div className="w-full bg-gray-200 rounded-full h-3 mb-6 overflow-hidden">
            <div
                className="bg-gradient-to-r from-purple-600 to-pink-600 h-full transition-all"
                style={{ width: `${(extracted / TOTAL_NUMBERS) * 100}%` }}
            />
        </div>
    );
}

export function Tabellone({ extractedNumbers = [], lastNumber = null }: TabelloneProps) {
    return (
        <div className="grid grid-cols-10 gap-1">
            {NUMBERS.map((num) => {
                const extracted = extractedNumbers.includes(num);
                return (
                    <div
                        key={num}
                        className={`flex items-center justify-center rounded-md font-bold text-sm sm:text-base aspect-square transition-all ${
                            extracted
                                ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white'
                                : 'bg-gray-100 text-gray-700'
                        } ${lastNumber === num ? 'ring-4 ring-yellow-400 z-10 scale-110' : ''}`}
                    >
                        {num}
                    </div>
                );
            })}
        </div>
    );
}
