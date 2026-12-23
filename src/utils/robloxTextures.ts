import {CanvasTexture, SRGBColorSpace} from 'three';
import {type Face} from '../episode';

export function canvasTexture(
  width: number, height: number, paint: (context: CanvasRenderingContext2D) => void,
) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext('2d');
  if (!context) throw new Error('Canvas 2D tidak tersedia.');
  paint(context);
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  return texture;
}

function paintFace(ctx: CanvasRenderingContext2D, face: Face) {
  ctx.fillStyle = '#281d29';
  ctx.strokeStyle = '#281d29';
  ctx.lineWidth = 9;
  ctx.lineCap = 'round';

  for (const side of [-1, 1]) {
    const x = 256 + side * 104;
    ctx.beginPath();
    ctx.ellipse(x, 106, face === 'surprised' ? 17 : 13, face === 'surprised' ? 30 : 23, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#fff5dd';
    ctx.beginPath();
    ctx.ellipse(x - 4, 97, 4, 6, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#281d29';

    if (face === 'surprised' || face === 'worried') {
      ctx.beginPath();
      ctx.moveTo(x - 21, face === 'worried' ? 52 - side * 9 : 48);
      ctx.quadraticCurveTo(x, 26, x + 21, face === 'worried' ? 52 + side * 9 : 48);
      ctx.stroke();
    }

    if (face === 'happy') {
      ctx.fillStyle = '#ed8c77';
      ctx.beginPath();
      ctx.ellipse(x + side * 26, 151, 22, 9, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#281d29';
    }
  }

  ctx.beginPath();
  if (face === 'surprised') {
    ctx.ellipse(256, 191, 29, 33, 0, 0, Math.PI * 2);
    ctx.fill();
  } else if (face === 'happy') {
    ctx.moveTo(192, 173);
    ctx.quadraticCurveTo(256, 196, 320, 173);
    ctx.bezierCurveTo(306, 246, 206, 246, 192, 173);
    ctx.fill();
    ctx.fillStyle = '#fff5dd';
    ctx.beginPath();
    ctx.moveTo(207, 181);
    ctx.quadraticCurveTo(256, 197, 305, 181);
    ctx.quadraticCurveTo(256, 220, 207, 181);
    ctx.fill();
  } else {
    ctx.moveTo(206, face === 'worried' ? 199 : 180);
    ctx.quadraticCurveTo(256, face === 'worried' ? 154 : 225, 306, face === 'worried' ? 199 : 180);
    ctx.stroke();
  }
}

export function createFaceTextures(): Record<Face, CanvasTexture> {
  return {
    neutral: canvasTexture(512, 256, (ctx) => paintFace(ctx, 'neutral')),
    surprised: canvasTexture(512, 256, (ctx) => paintFace(ctx, 'surprised')),
    worried: canvasTexture(512, 256, (ctx) => paintFace(ctx, 'worried')),
    happy: canvasTexture(512, 256, (ctx) => paintFace(ctx, 'happy')),
  };
}
