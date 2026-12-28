import {CanvasTexture, SRGBColorSpace} from 'three';
import {faceIds, type Face} from '../episode';
import {isCartoonFace, paintCartoonFace} from './cartoonFace';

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
  if (isCartoonFace(face)) {
    ctx.scale(512 / 384, 256 / 384);
    paintCartoonFace(ctx, face);
    return;
  }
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

  }

  ctx.beginPath();
  if (face === 'surprised') {
    ctx.ellipse(256, 191, 29, 33, 0, 0, Math.PI * 2);
    ctx.fill();
  } else {
    ctx.moveTo(206, face === 'worried' ? 199 : 180);
    ctx.quadraticCurveTo(256, face === 'worried' ? 154 : 225, 306, face === 'worried' ? 199 : 180);
    ctx.stroke();
  }
}

export function createFaceTextures(): Record<Face, CanvasTexture> {
  return Object.fromEntries(faceIds.map(face => [face, canvasTexture(512, 256, ctx => paintFace(ctx, face))])) as Record<Face, CanvasTexture>;
}
