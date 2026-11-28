import { SceneManager } from "./scene_manager.js";
import { AudioManager } from "./audio_manager.js";
import { MainMenuScene } from "./menu_scene.js";
import { GameplayScene } from "./gameplay_scene.js";
import { GameOverScene } from "./gameover_scene.js";

const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const audioManager = new AudioManager();
audioManager.addSFX("Start", "Aset/Start.wav");
audioManager.addSFX("Spike", "Aset/Spike.wav");
audioManager.addSFX("Coin", "Aset/Coin.wav");
audioManager.addSFX("Gameover", "Aset/Gameover.wav");

const sceneManager = new SceneManager(audioManager);
sceneManager.addScene("MainMenu", new MainMenuScene(sceneManager));
sceneManager.addScene("Gameplay", new GameplayScene(sceneManager));
sceneManager.addScene("GameOver", new GameOverScene(sceneManager));

sceneManager.changeScene("MainMenu");

document.addEventListener("keydown", (event) => {
    sceneManager.handleInput(event);
});

document.addEventListener("keyup", (event) => {
    sceneManager.handleInput(event);
});


function gameLoop() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    sceneManager.update();
    sceneManager.draw(ctx);
    requestAnimationFrame(gameLoop);
}

gameLoop();
