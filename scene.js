export class Scene {
    constructor(manager) {
        this.background = new Image();
        this.background.src = "Aset/BG.png";
        this.manager = manager
    }

    enter() {}
    draw(ctx) {
        ctx.drawImage(this.background, 0, 0, ctx.canvas.width, ctx.canvas.height);
    }
    handleInput(event, eventType) {}
    update() {}
}