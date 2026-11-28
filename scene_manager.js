export class SceneManager {
    constructor(audioManager) {
        this.scenes = {};
        this.audioManager = audioManager;
        this.currentScene = null;
        this.playerScore = 0;
    }

    addScene(name, scene) {
        this.scenes[name] = scene;
    }

    changeScene(name) {
        if (this.scenes[name]) {
            this.currentScene = this.scenes[name];
            this.currentScene.enter();
        } else {
            console.error(`Scene "${name}" does not exist.`);
        }
    }

    update() {
        if (this.currentScene) {
            this.currentScene.update();
        }
    }

    draw(ctx) {
        if (this.currentScene) {
            this.currentScene.draw(ctx);
        }
    }

    handleInput(event) {
        if (this.currentScene) {
            this.currentScene.handleInput(event);
        }
    }
}