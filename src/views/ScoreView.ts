import { Container, Text } from "pixi.js";

export class ScoreView extends Container {
    private textScore: Text;

    constructor() {
        super();
        this.textScore = new Text({
            text: `Score: 0`,
            style: {
                fontSize: 24,
                fill: 0xffffff,
            },
        });
        this.addChild(this.textScore);
    }
    // public addScore(){
    //     this.scoreNumber += this.playerPoints;
    //     this.textScore.text = `Score: ${this.scoreNumber}`;
    // }
    // public clearScore(){
    //     this.scoreNumber = 0;
    //     this.textScore.text = `Score: ${this.scoreNumber}`
    // }

     public updateScore(score: number) {
        this.textScore.text = `Score: ${score}`;
    }
}
