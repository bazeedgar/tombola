// Board generation

import type { Board, TombolaNumber, Sheet, Cell } from './types';
import { shuffle } from '../utils/shuffle';

const ROWS = 3;
const COLS = 9;
const NUM_PER_ROW = 5;
const MAX_NUM_PER_COL = 3;
const NUM_BOARDS_PER_SHEET = 6;
const NUM_PER_BOARD = ROWS * NUM_PER_ROW;

/**
 * Returns the column index for a given Tombola number.
 *
 * 1..9 -> 0, 10..19 -> 1, ..., 80..90 -> 8
 *
 * @param n The Tombola number.
 * @returns The column index (0-8).
 */
const columnOf = (n: TombolaNumber): number => (n === 90 ? 8 : Math.floor(n / 10));

/**
 * Given a column index, returns the array of numbers that belong to that column.
 *
 * @param col The column index (0-8).
 * @returns The array of numbers in the specified column.
 */
function columnNumbers(col: number): TombolaNumber[] {
    const min = col === 0 ? 1 : col * 10;
    const max = col === COLS - 1 ? 90 : col * 10 + 9;
    return Array.from({ length: max - min + 1 }, (_, i) => min + i) as TombolaNumber[];
}

/**
 * Validates a Tombola board.
 *
 * A valid board must satisfy the following conditions:
 *  - 15 unique integers in the range 1..90
 *  - each row (5 elements) strictly ascending by column (no two in same column)
 *  - each column holds 1-3 numbers, ascending top to bottom
 *
 * @param board The Tombola board to validate.
 * @returns True if the board is valid, false otherwise.
 */
export function validateBoard(board: Board): boolean {
    if (!Array.isArray(board) || board.length !== NUM_PER_BOARD) return false;
    if (board.some((n) => !Number.isInteger(n) || n < 1 || n > 90)) return false;
    if (new Set(board).size !== NUM_PER_BOARD) return false;

    const columns: TombolaNumber[][] = Array.from({ length: COLS }, () => []);

    for (let r = 0; r < ROWS; r++) {
        let prevCol = -1;
        for (let i = 0; i < NUM_PER_ROW; i++) {
            const n = board[r * NUM_PER_ROW + i];
            const col = columnOf(n);
            if (col <= prevCol) return false; // unsorted or same column twice
            prevCol = col;
            columns[col].push(n);
        }
    }

    return columns.every((nums) => {
        if (nums.length < 1 || nums.length > MAX_NUM_PER_COL) return false;
        return nums.every((n, i) => i === 0 || n > nums[i - 1]);
    });
}

/**
 * Validates a Tombola sheet.
 *
 * A valid sheet must satisfy the following conditions:
 *  - Contains exactly NUM_BOARDS_PER_SHEET boards
 *  - Each board is valid
 *  - All 90 numbers appear exactly once across the sheet
 *
 * @param sheet The Tombola sheet to validate.
 * @returns True if the sheet is valid, false otherwise.
 */
export function validateSheet(sheet: Sheet): boolean {
    if (!Array.isArray(sheet) || sheet.length !== NUM_BOARDS_PER_SHEET) return false;
    if (!sheet.every(validateBoard)) return false;
    return new Set(sheet.flat()).size === 90;
}

/**
 * Generates random column counts for a Tombola board.
 * Each column will have between 1 and MAX_NUM_PER_COL numbers.
 * The total number of numbers will be NUM_PER_BOARD.
 *
 * @returns An array of length COLS with the count of numbers in each column.
 */
function randomColumnCounts(): number[] {
    const counts = new Array<number>(COLS).fill(1);
    for (let remaining = NUM_PER_BOARD - COLS; remaining > 0; remaining--) {
        const open = counts.flatMap((n, i) => (n < MAX_NUM_PER_COL ? [i] : []));
        counts[shuffle(open)[0]]++;
    }
    return counts;
}

// Precomputed subsets of row indices for 1, 2, or 3 numbers in a column.
const ROW_SUBSETS: Record<number, number[][]> = {
    1: [[0], [1], [2]],
    2: [
        [0, 1],
        [0, 2],
        [1, 2],
    ],
    3: [[0, 1, 2]],
};

/**
 * Places numbers in columns according to the given counts.
 *
 * @param counts Array of length COLS with the count of numbers in each column.
 * @returns A 2D array where placement[col] contains the row indices for that column, or null if no valid placement exists.
 */
function placeColumns(counts: readonly number[]): number[][] | null {
    const load = [0, 0, 0];
    const placement: number[][] = [];

    // Depth-first search to place numbers in columns while respecting row limits.
    const dfs = (col: number): boolean => {
        if (col === COLS) return load.every((n) => n === NUM_PER_ROW);
        for (const rows of shuffle(ROW_SUBSETS[counts[col]])) {
            if (rows.some((r) => load[r] >= NUM_PER_ROW)) continue;
            rows.forEach((r) => load[r]++);
            placement[col] = rows;
            if (dfs(col + 1)) return true;
            rows.forEach((r) => load[r]--);
        }
        return false;
    };

    return dfs(0) ? placement : null;
}

/**
 * Builds a board from the given picks and placement.
 *
 * @param picks Array of numbers picked for each column.
 * @param placement Array of row indices for each column.
 * @returns A flattened board.
 */
function buildBoard(picks: TombolaNumber[][], placement: number[][]): Board {
    const rows: TombolaNumber[][] = [[], [], []];
    for (let c = 0; c < COLS; c++) {
        placement[c].forEach((row, i) => rows[row].push(picks[c][i]));
    }
    return rows.flat() as Board;
}

/**
 * Generates an infinite sequence of random boards.
 *
 * @returns A generator yielding boards.
 */
export function* generateBoard(): Generator<Board, never, void> {
    while (true) {
        const counts = randomColumnCounts();
        const placement = placeColumns(counts);
        if (!placement) throw new Error(`no row placement for counts [${counts}]`);

        const picks = counts.map((count, c) =>
            shuffle(columnNumbers(c))
                .slice(0, count)
                .sort((a, b) => a - b)
        );
        yield buildBoard(picks, placement);
    }
}

/**
 * Generates the counts for each board in a sheet.
 *
 * @returns A 2D array of counts for each board and column.
 */
function sheetCounts(): number[][] {
    const extraCol = Array.from(
        { length: COLS },
        (_, c) => columnNumbers(c).length - NUM_BOARDS_PER_SHEET
    );
    const extraCard = new Array<number>(NUM_BOARDS_PER_SHEET).fill(NUM_PER_BOARD - COLS);
    const counts = Array.from({ length: NUM_BOARDS_PER_SHEET }, () =>
        new Array<number>(COLS).fill(1)
    );

    const dfs = (cell: number): boolean => {
        if (cell === NUM_BOARDS_PER_SHEET * COLS) return true;
        const card = Math.floor(cell / COLS);
        const col = cell % COLS;
        const cellsLeftInRow = COLS - col - 1;
        const cardsLeftInCol = NUM_BOARDS_PER_SHEET - card - 1;

        for (const e of shuffle([0, 1, 2])) {
            if (e > extraCard[card] || e > extraCol[col]) continue;
            const needCard = extraCard[card] - e;
            const needCol = extraCol[col] - e;
            if (needCard > 2 * cellsLeftInRow || needCol > 2 * cardsLeftInCol) continue;

            extraCard[card] -= e;
            extraCol[col] -= e;
            counts[card][col] = 1 + e;
            if (dfs(cell + 1)) return true;
            extraCard[card] += e;
            extraCol[col] += e;
        }
        return false;
    };

    if (!dfs(0)) throw new Error('unreachable: sheet counts always feasible');
    return counts;
}

/**
 * Generates an infinite sequence of sheets.
 *
 * @returns A generator yielding sheets.
 */
export function* generateSheet(): Generator<Sheet, never, void> {
    while (true) {
        const counts = sheetCounts();
        const placements = counts.map((c) => {
            const p = placeColumns(c);
            if (!p) throw new Error(`no row placement for counts [${c}]`);
            return p;
        });

        // picks[card][col]
        const picks: TombolaNumber[][][] = Array.from({ length: NUM_BOARDS_PER_SHEET }, () => []);
        for (let c = 0; c < COLS; c++) {
            const nums = shuffle(columnNumbers(c));
            let offset = 0;
            for (let card = 0; card < NUM_BOARDS_PER_SHEET; card++) {
                const n = counts[card][c];
                picks[card][c] = nums.slice(offset, offset + n).sort((a, b) => a - b);
                offset += n;
            }
        }

        yield picks.map((p, card) => buildBoard(p, placements[card]!)) as unknown as Sheet;
    }
}

/**
 *
 * @param board The board to convert to a grid.
 * @returns A 2D array representing the board as a grid with numbers placed in their respective columns and null for empty cells.
 */
export function boardToGrid(board: Board): Cell[][] {
    const grid: Cell[][] = Array.from({ length: ROWS }, () => new Array<Cell>(COLS).fill(null));
    for (let r = 0; r < ROWS; r++) {
        for (let i = 0; i < NUM_PER_ROW; i++) {
            const n = board[r * NUM_PER_ROW + i];
            grid[r][columnOf(n)] = n;
        }
    }
    return grid;
}
