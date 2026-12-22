import { Board } from '@/lib/tombola/types';
import { boardToGrid } from '@/lib/tombola/boards';

// Grid lines are drawn with borders (not backgrounds) so they survive printing.
export default function Card({ numbers, text }: { numbers: Board; text?: string }) {
    const grid = boardToGrid(numbers);

    return (
        <div className="@container w-full max-w-[540px] break-inside-avoid border-2 border-black bg-white font-sans">
            <div className="grid grid-cols-9 border-t border-l border-black">
                {grid.flat().map((cell, i) => (
                    <div
                        key={i}
                        className="flex aspect-[1/1.1] items-center justify-center border-r border-b border-black text-[clamp(10px,8cqw,26px)] font-bold text-black"
                    >
                        {cell}
                    </div>
                ))}
            </div>
            {text && (
                <div className="truncate border-t border-black px-1 py-1 text-left text-[clamp(8px,3cqw,12px)] font-bold text-black">
                    {text}
                </div>
            )}
        </div>
    );
}
