import { Scene } from "./scene.js";

export class MainMenuScene extends Scene {
    constructor(manager) {
        super(manager);
        //this.background.src = "Aset/Menu.png";
    }

    enter() {
        this.manager.audioManager.playBGM("Aset/PixelicMorningLooped.wav", 1.0);
    }

    draw(ctx) {
        super.draw(ctx);
        ctx.fillStyle = "bold white";
        ctx.font = "30px Arial";
        ctx.textAlign = "center";
        ctx.fillText("Coin Chaser", ctx.canvas.width / 2, 0 + 50);

        ctx.fillStyle = "white";
        ctx.font = "18px Arial";
        ctx.textAlign = "center";
        ctx.fillText("Press Enter to Start", ctx.canvas.width / 2, ctx.canvas.height / 2 + 50);
    }

    handleInput(event) {
        if (event.key === "Enter" && event.type === "keydown") {
            this.manager.changeScene("Gameplay");
            this.manager.audioManager.playSFX("Start", 1.0);
        }
    }
}