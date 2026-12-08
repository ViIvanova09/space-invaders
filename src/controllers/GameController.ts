import { GameModel } from "../models/GameModel";
import { ScoreView } from "../views/ScoreView";

export class GameController {
    constructor(
        private model: GameModel,
        private scoreView: ScoreView 
    ){}

     public handleScoreIncrease() {
        this.model.addScore();
        this.scoreView.updateScore(this.model.getScore());
    }
    public handleClearScore() {
        this.model.clearScore();
        this.scoreView.updateScore(this.model.getScore())
    }
}