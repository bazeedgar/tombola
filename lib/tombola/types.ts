type Enumerate<N extends number, R extends number[] = []> =
    R["length"] extends N
    ? R[number]
    : Enumerate<N, [...R, R["length"]]>;

type Range<From extends number, To extends number> =
    Exclude<Enumerate<To>, Enumerate<From>> | To;

export type TombolaNumber = Range<1, 90>;

type FixedLengthArray<T, N extends number, R extends T[] = []> = R['length'] extends N ? R : FixedLengthArray<T, N, [T, ...R]>;
const NUM_PER_BOARD = 15;

export type Board = FixedLengthArray<TombolaNumber, typeof NUM_PER_BOARD>;

/** 6 boards covering every number 1..90 exactly once. */
export type Sheet = readonly [Board, Board, Board, Board, Board, Board];
