import { Scene } from "./scene.js";
import { Player } from "./entity.js";
import { Coin } from "./entity.js";
import { Spike } from "./entity.js";

export class GameplayScene extends Scene {
    constructor(manager) {
        super(manager);
        //this.background.src = "Aset/Background.png";
        this.player = null;
        this.coins = [];
        this.spikes = [];
        const canvas = document.getElementById("gameCanvas");
        this.canvasWidth = canvas.width;
        this.canvasHeight = canvas.height;
        this.time_play = 30;
        this.timer;
        this.keysState = {
            "arrowup": false,
            "arrowdown": false,
            "arrowleft": false,
            "arrowright": false
        }
    }

    enter() {
        this.manager.audioManager.playSFX("Start", 1.0);
        this.addCoin(3); // Add 3 coins
        this.addSpike(2); // Add 2 spikes
        this.player = new Player(100, 100, 40, 40,  "Aset/Wisp.png", "white", 3);
        this.player.health = 3; // Set initial health
        this.manager.playerScore = 0; // Reset score
        this.time_play = 60;
        
        this.timer = setInterval(() => {
            this.time_play--;
            if (this.time_play < 0) {
                this.manager.changeScene("GameOver");
                clearInterval(this.timer);
            }
        }, 1000);
    }


    draw(ctx) {
        super.draw(ctx);
        this.drawUI(ctx);
        this.player.draw(ctx);
        for (let index = 0; index < this.coins.length; index++) {
            this.coins[index].draw(ctx);
        }
        for (let index = 0; index < this.spikes.length; index++) {
            this.spikes[index].draw(ctx);
        }
    }

    drawUI(ctx) {
        // Score
        ctx.fillStyle = "white";
        ctx.font = "18px Arial";
        ctx.textAlign = "left";
        ctx.fillText("Score: " + this.manager.playerScore, 10, 30);

        ctx.fillStyle = "white";
        ctx.font = "18px Arial";
        ctx.textAlign = "left";
        ctx.fillText("Health: " + this.player.health, 10, 60);
        // Time Left
        ctx.fillStyle = "white";
        ctx.font = "18px Arial";
        ctx.textAlign = "right";
        ctx.fillText("Time Left: " + this.time_play, this.canvasWidth - 10, 30);
    }


    update() {
        if (!this.player) {
            console.error('Player not initialized');
            return;
        }
        if (this.keysState.arrowup) this.player.moveUp();
        if (this.keysState.arrowdown) this.player.moveDown();
        if (this.keysState.arrowleft) this.player.moveLeft();
        if (this.keysState.arrowright) this.player.moveRight();
        this.player.handleSideBorder();

        // Update coin and spike positions
        for (let index = 0; index < this.coins.length; index++) {
            if (this.isColliding(this.player, this.coins[index], -5)){
                if (this.coins[index].colliderActive) {
                    this.onTouchCoin(this.coins[index]);
                    this.player.doHitEffect("yellow");
                }
            }
        }
        for (let index = 0; index < this.spikes.length; index++) {
            if (this.isColliding(this.player, this.spikes[index], 10)) {
                if (this.spikes[index].colliderActive) {
                    this.onTouchSpike(this.spikes[index]);
                    this.player.doHitEffect("red");
                }
            }
        }
    }

    handleInput(event) {
        const key = event.key.toLowerCase(); // Ubah semua input jadi huruf kecil
        if (event.type === "keydown") {
            if (event.key === "Escape") {
                clearInterval(timer);
                this.manager.changeScene("MainMenu");
            } 
            if (key === "w" || event.key === "ArrowUp") this.keysState.arrowup = true;
            if (key === "s" || event.key === "ArrowDown") this.keysState.arrowdown = true;
            if (key === "a" || event.key === "ArrowLeft") this.keysState.arrowleft = true;
            if (key === "d" || event.key === "ArrowRight") this.keysState.arrowright = true;
        } else if (event.type === "keyup") {
            if (key === "w" || event.key === "ArrowUp") this.keysState.arrowup = false;
            if (key === "s" || event.key === "ArrowDown") this.keysState.arrowdown = false;
            if (key === "a" || event.key === "ArrowLeft") this.keysState.arrowleft = false;
            if (key === "d" || event.key === "ArrowRight") this.keysState.arrowright = false;
        }
    }
    addSpike(totalSpikes) {
        for (let i = 0; i < totalSpikes; i++) {
            const spike = new Spike(this.randomVector2Canvas().x, this.randomVector2Canvas().y, 30, 30, "Aset/Mine.png");
            this.spikes.push(spike);
        }
    }
    
    addCoin(totalCoins) {
        for (let i = 0; i < totalCoins; i++) {
            const coin = new Coin(this.randomVector2Canvas().x, this.randomVector2Canvas().y, 30, 30, "Aset/Essence.png");
            this.coins.push(coin);
        }
    }

    onTouchCoin(coin) {
        this.manager.playerScore += coin.value;
        coin.x = this.randomVector2Canvas().x;
        coin.y = this.randomVector2Canvas().y;
        this.manager.audioManager.playSFX("Coin", 1.0);
    }

    onTouchSpike(spike) {
        this.player.health -= 1;
        if (this.player.health <= 0) {
            clearInterval(this.timer);
            this.manager.changeScene("GameOver");
            return;
        }
        spike.x = this.randomVector2Canvas().x;
        spike.y = this.randomVector2Canvas().y;
        this.manager.audioManager.playSFX("Spike", 1.0);
    }

    randomVector2Canvas() {
    const val = {
        x : Math.random() * this.canvasWidth - 50,
        y : Math.random() * this.canvasHeight - 50
        };
    return val
    }

    isColliding(a, b, offset = 0) {
        // offset > 0  : Inner offset (hitbox mengecil, lebih pemaaf buat spike)
        // offset < 0  : Outer offset (hitbox membesar, enak buat ngambil coin)
        return (
            a.x + offset < b.x + b.width - offset &&
            a.x + a.width - offset > b.x + offset &&
            a.y + offset < b.y + b.height - offset &&
            a.y + a.height - offset > b.y + offset
        )
    }
}