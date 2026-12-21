import { TombolaNumber } from './types';
import { shuffle_i } from '../utils/shuffle';

class TombolaGame {
    private round: number = -1;
    private numbers: TombolaNumber[] = Array.from(
        { length: 90 },
        (_, i) => (i + 1) as TombolaNumber
    );

    constructor() {
        shuffle_i(this.numbers);
    }

    extractNumber(): TombolaNumber | null {
        if (this.finished()) return null;
        this.round++;
        return this.numbers[this.round];
    }

    finished(): boolean {
        return this.round + 1 >= this.numbers.length;
    }

    extractedNumbers(): TombolaNumber[] {
        return this.numbers.slice(0, this.round + 1);
    }
}

export default TombolaGame;
