import {cartoonFaces, type CartoonFace, type Face} from '../episode';

export const isCartoonFace = (face: Face): face is CartoonFace =>
  (cartoonFaces as readonly Face[]).includes(face);

export function paintCartoonFace(ctx: CanvasRenderingContext2D, face: CartoonFace, speaking = false) {
  const ink = '#301d31';
  ctx.lineCap = 'round';
  ctx.strokeStyle = ink;
  for (const side of [-1, 1]) {
    const x = 192 + side * 77;
    ctx.lineWidth = 11;
    ctx.beginPath();
    ctx.moveTo(x - 27, face === 'angry' ? 90 + side * 17 : face === 'sad' ? 90 - side * 10 : 92);
    ctx.quadraticCurveTo(x, face === 'panic' ? 50 : 80,
      x + 27, face === 'angry' ? 90 - side * 17 : face === 'sad' ? 90 + side * 10 : 89);
    ctx.stroke();

    if (face === 'happy') {
      ctx.beginPath();
      ctx.moveTo(x - 27, 163);
      ctx.quadraticCurveTo(x, 106, x + 27, 163);
      ctx.stroke();
      continue;
    }
    const eyeHeight = {panic: 44, smug: 14, angry: 24, sad: 29, calm: 31}[face];
    ctx.fillStyle = '#fff8ea';
    ctx.beginPath();
    ctx.ellipse(x, 151, face === 'panic' ? 35 : 29, eyeHeight, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = ink;
    ctx.lineWidth = 4;
    ctx.stroke();
    ctx.fillStyle = ink;
    ctx.beginPath();
    ctx.ellipse(x + (face === 'smug' ? 10 : 3), 153, face === 'panic' ? 8 : 13,
      face === 'panic' ? 10 : Math.min(23, eyeHeight - 3), 0, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.fillStyle = ink;
  ctx.strokeStyle = ink;
  ctx.lineWidth = 9;
  ctx.beginPath();
  if (speaking && face !== 'panic' && face !== 'happy') {
    const leftY = face === 'sad' ? 273 : 251;
    const rightY = face === 'smug' ? 236 : leftY;
    const midY = face === 'sad' ? 242 : face === 'angry' ? 248 : 267;
    ctx.moveTo(144,leftY);
    ctx.quadraticCurveTo(192,midY,240,rightY);
    ctx.quadraticCurveTo(192,face === 'sad' ? 295 : 310,144,leftY);
    ctx.fill();
    if (face === 'calm' || face === 'smug') {
      ctx.fillStyle='#fff5e1';
      ctx.beginPath();
      ctx.moveTo(158,leftY+3);
      ctx.quadraticCurveTo(192,midY+5,226,rightY+3);
      ctx.quadraticCurveTo(192,midY+15,158,leftY+3);
      ctx.fill();
    }
  } else if (face === 'panic') {
    ctx.ellipse(192, 273, 34, 41, 0, 0, Math.PI * 2);
    ctx.fill();
  } else if (face === 'happy') {
    ctx.moveTo(119, 241);
    ctx.quadraticCurveTo(192, 262, 265, 241);
    ctx.bezierCurveTo(256, 333, 128, 333, 119, 241);
    ctx.fill();
    ctx.fillStyle = '#fff5e1';
    ctx.beginPath();
    ctx.moveTo(136, 248);
    ctx.quadraticCurveTo(192, 266, 248, 248);
    ctx.quadraticCurveTo(192, 283, 136, 248);
    ctx.fill();
  } else {
    ctx.moveTo(148, face === 'sad' ? 277 : 258);
    ctx.quadraticCurveTo(193, face === 'sad' ? 231 : face === 'angry' ? 248 : 290,
      236, face === 'smug' ? 237 : face === 'sad' ? 277 : 258);
    ctx.stroke();
  }
}
