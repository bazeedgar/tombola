export enum TombolaGameState {
    NotStarted,
    InProgress,
    Finished
}

class TombolaGame {
    state: TombolaGameState = TombolaGameState.NotStarted;

    start() {
        this.state = TombolaGameState.InProgress;
    }

    finish() {
        this.state = TombolaGameState.Finished;
    }
}

export default TombolaGame;