import { useEffect, type RefObject } from 'react';
import {
  buildField,
  drawFieldRegion,
  FIELD_FONT,
  glowRegion,
  mergeRegions,
  type Field,
  type Glow,
  type Region,
} from '../lib/asciiField';

const INTERACTIVE_QUERY = '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)';
const MAX_PIXEL_RATIO = 2;
const FADE_STEP = 0.06;
const INK_PROPERTY = '--text-strong';

function readInkColor(): string {
  return getComputedStyle(document.documentElement).getPropertyValue(INK_PROPERTY).trim();
}

function fitCanvasToScreen(canvas: HTMLCanvasElement, context: CanvasRenderingContext2D) {
  const ratio = Math.min(MAX_PIXEL_RATIO, window.devicePixelRatio || 1);
  canvas.width = canvas.clientWidth * ratio;
  canvas.height = canvas.clientHeight * ratio;
  context.setTransform(ratio, 0, 0, ratio, 0, 0);
}

function wholeCanvas(canvas: HTMLCanvasElement): Region {
  return { left: 0, top: 0, right: canvas.clientWidth, bottom: canvas.clientHeight };
}

export function useAsciiField(canvasRef: RefObject<HTMLCanvasElement | null>) {
  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d');
    if (!canvas || !context) return;

    const ink = readInkColor();
    const glow: Glow = { x: 0, y: 0, strength: 0 };
    let field: Field | null = null;
    let litRegion: Region | null = null;
    let frame = 0;

    function drawAll() {
      if (!canvas || !context) return;
      fitCanvasToScreen(canvas, context);
      field = buildField(canvas.clientWidth, canvas.clientHeight);
      drawFieldRegion(context, field, ink, glow, wholeCanvas(canvas));
    }

    function drawGlow() {
      if (!context || !field) return;
      const current = glowRegion(glow);
      drawFieldRegion(context, field, ink, glow, litRegion ? mergeRegions(litRegion, current) : current);
      litRegion = glow.strength > 0 ? current : null;
    }

    function scheduleGlow() {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(drawGlow);
    }

    function followPointer(event: PointerEvent) {
      glow.x = event.clientX;
      glow.y = event.clientY;
      glow.strength = 1;
      scheduleGlow();
    }

    function fadeGlow() {
      glow.strength = Math.max(0, glow.strength - FADE_STEP);
      drawGlow();
      if (glow.strength > 0) frame = requestAnimationFrame(fadeGlow);
    }

    function startFade() {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(fadeGlow);
    }

    function redrawAfterResize() {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(drawAll);
    }

    let cancelled = false;
    document.fonts.load(FIELD_FONT).then(() => {
      if (!cancelled) drawAll();
    });

    const interactive = window.matchMedia(INTERACTIVE_QUERY).matches;
    window.addEventListener('resize', redrawAfterResize);
    if (interactive) {
      window.addEventListener('pointermove', followPointer);
      document.documentElement.addEventListener('pointerleave', startFade);
    }

    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', redrawAfterResize);
      window.removeEventListener('pointermove', followPointer);
      document.documentElement.removeEventListener('pointerleave', startFade);
    };
  }, [canvasRef]);
}
