/**
 *  Shuffles an array of items. The original array is not modified.
 * 
 * @param items The array of items to shuffle.
 * @returns A new array with the items shuffled.

 */
export function shuffle<T>(items: readonly T[]): T[] {
    const result = [...items];
    for (let i = result.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [result[i], result[j]] = [result[j], result[i]];
    }
    return result;
}

/**
 *  Shuffles an array of items in place
 * 
 * @param items The array of items to shuffle.
 * @returns The same array with the items shuffled.
 */
export function shuffle_i<T>(items: T[]): T[] {
    for (let i = items.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [items[i], items[j]] = [items[j], items[i]];
    }
    return items;
}

export default shuffle;