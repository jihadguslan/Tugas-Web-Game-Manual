import { Scene } from "./scene.js";

export class GameOverScene extends Scene {
    constructor(manager) {
        super(manager);
        //this.background.src = "Aset/GameOver.png";
    }

    enter() {
        this.manager.audioManager.playSFX("Gameover", 1.0);
    }

    draw(ctx) {
        super.draw(ctx);
        ctx.fillStyle = "bold white";
        ctx.font = "30px Arial";
        ctx.textAlign = "center";
        ctx.fillText("Game Over", ctx.canvas.width / 2, 0 + 50);
        ctx.fillText("Score: " + this.manager.playerScore, ctx.canvas.width / 2, 0 + 100);
        ctx.fillText("Press Enter to Return to Menu", ctx.canvas.width / 2, ctx.canvas.height / 2 + 50);
    }

    handleInput(event) {
        if (event.key === "Enter" && event.type === "keydown") {
            this.manager.changeScene("MainMenu");
        }
    }
}