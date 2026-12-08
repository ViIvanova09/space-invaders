export class GameModel {
    private score: number;
    private health: number;
    private playerPoints: number;
    private gameStatus: "playing" | "gameOver" | "victory";

    constructor() {
        this.score = 0;
        this.health = 50;
        this.playerPoints = 10;
        this.gameStatus = "playing";
    }

    // getters

    public getScore() {
        return this.score;
    }
    public getHealth() {
        return this.health;
    }
    public getGameStatus() {
        return this.gameStatus;
    }

    // state-changing methods
    public addScore() {
        this.score += this.playerPoints;
    }

    public clearScore() {
        this.score = 0;
    }
}
