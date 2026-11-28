export class Entity {
    constructor(x, y, width, height, imgSrc, altColor = "gray") {
        this.x = x;
        this.y = y;
        this.width = width;
        this.height = height;
        this.scale = 1.0;
        this.altColor = altColor;
        this.isGlowing = false;
        this.glowColor = "#bd0a0a;";
        this.img = new Image();
        this.img.src = imgSrc;
        const canvas = document.getElementById("gameCanvas");
        this.canvasWidth = canvas.width;
        this.canvasHeight = canvas.height;
        this.colliderActive = true;
    }

    draw(ctx) {
        const drawW = this.width * this.scale;
        const drawH = this.height * this.scale;
        
        // Geser setengah selisihnya biar membesarnya tetep di tengah
        const drawX = this.x - (drawW - this.width) / 2;
        const drawY = this.y - (drawH - this.height) / 2;
        if (this.isGlowing) {
            ctx.shadowColor = this.glowColor;
            ctx.shadowBlur = 20;
        } else {
            ctx.shadowBlur = 0;
        }
        if (this.img.complete && this.img.naturalWidth !== 0) {
            ctx.drawImage(this.img, drawX, drawY, drawW, drawH);
        } else {
            ctx.fillStyle = this.altColor;
            ctx.fillRect(drawX, drawY, drawW, drawH);
        }
    }

    doHitEffect(color) {
        this.scale = 1.35;
        this.isGlowing = true;
        this.glowColor = color;
        setTimeout(() => {
            this.isGlowing = false;
            this.scale = 1;
        }, 150);
    }
}

export class Player extends Entity {
    constructor(x, y, width, height, imgSrc, altColor = "white", speed) {
        super(x, y, width, height, imgSrc);
        this.speed = speed;
        this.score = 0;
        this.health = 3;
    }
    
    draw(ctx) {
        super.draw(ctx);
    }

    moveLeft(){
        this.x -= this.speed;
    }

    moveRight(){
        this.x += this.speed;
    }

    moveUp(){
        this.y -= this.speed;
    }

    moveDown(){
        this.y += this.speed;
    }

    handleSideBorder() {
        if (this.x < 0) this.x = 0;
        if (this.y < 0) this.y = 0;
        if (this.x + this.width > this.canvasWidth) this.x = this.canvasWidth - this.width;
        if (this.y + this.height > this.canvasHeight) this.y = this.canvasHeight - this.height;
    }

    addScore(value) {
        this.score += value;
    }

}

export class Coin extends Entity {
    constructor(x, y, width, height, imgSrc) {
        super(x, y, width, height, imgSrc, "yellow");
        this.value = 5;
    }

}

export class Spike extends Entity {
    constructor(x, y, width, height, imgSrc) {
        super(x, y, width, height, imgSrc, "red");
        this.damage = 1;
    }
}
