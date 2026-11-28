import { canvas, ctx, margin } from './canvas.js';

export function drawCloth() {
    ctx.fillStyle = "rgb(26,130,30)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
}

export function drawWood() {
    ctx.fillStyle = "rgb(135, 49, 18)";
    ctx.fillRect(0, 0, canvas.width, margin);
    ctx.fillRect(0, canvas.height - margin, canvas.width, margin);
    ctx.fillRect(0, 0, margin, canvas.height);
    ctx.fillRect(canvas.width - margin, 0, margin, canvas.height);
}