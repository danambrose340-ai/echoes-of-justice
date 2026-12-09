'use client';

import { useEffect } from 'react';

// One set of effects for every button on the site (any <button> or element with class
// "btn"). While the cursor is on a button, or it has keyboard focus:
//   - a ring of green liquid metal flows around it (WebGL shader from @paper-design/shaders;
//     where WebGL 2 is missing, the CSS ring in globals.css is used instead), and
//   - gold paint is thrown at it: specks and splats land in quick succession for about
//     five seconds. They land underneath the label, so the name stays readable.
// A single shader canvas is shared and moved to whichever button is active, so the page
// never holds more than one WebGL context for buttons.

const SELECTOR = 'button, .btn';
const THROW_MS = 5000;
const TICK_MS = 55;
const MAX_SPECKS = 280;

const rand = (min: number, max: number) => min + Math.random() * (max - min);

function blobRadius() {
  const r = () => Math.round(rand(38, 62));
  return `${r()}% ${r()}% ${r()}% ${r()}% / ${r()}% ${r()}% ${r()}% ${r()}%`;
}

function addSpeck(layer: HTMLElement, x: number, y: number, size: number, delay = 0) {
  const speck = document.createElement('span');
  speck.className = 'paint-speck';
  speck.style.cssText =
    `left:${x.toFixed(1)}px;top:${y.toFixed(1)}px;width:${size.toFixed(1)}px;height:${(size * rand(0.75, 1.2)).toFixed(1)}px;` +
    `border-radius:${blobRadius()};--fx:${rand(-70, 70).toFixed(0)}px;--fy:${rand(-70, -18).toFixed(0)}px;` +
    `--rot:${rand(0, 360).toFixed(0)}deg;animation-delay:${delay}ms`;
  layer.appendChild(speck);
}

/** One throw: usually a few specks, sometimes a heavy splat with droplets and a drip. */
function throwPaint(layer: HTMLElement, width: number, height: number, count: number) {
  for (let i = 0; i < count; i += 1) {
    const x = rand(0, width);
    const y = rand(0, height);
    if (Math.random() < 0.16) {
      const size = rand(7, 13);
      addSpeck(layer, x, y, size);
      const droplets = Math.round(rand(3, 6));
      for (let d = 0; d < droplets; d += 1) {
        const angle = rand(0, Math.PI * 2);
        const reach = size * rand(0.8, 2.4);
        addSpeck(layer, x + Math.cos(angle) * reach, y + Math.sin(angle) * reach, rand(1, 2.6), 45);
      }
      if (Math.random() < 0.45) {
        const drip = document.createElement('span');
        drip.className = 'paint-drip';
        drip.style.cssText = `left:${x.toFixed(1)}px;top:${y.toFixed(1)}px;width:${rand(1.6, 2.6).toFixed(1)}px;height:${rand(7, 16).toFixed(1)}px`;
        layer.appendChild(drip);
      }
    } else {
      addSpeck(layer, x, y, rand(2, 6));
    }
  }
}

export default function ButtonEffects() {
  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let active: HTMLElement | null = null;
    let layer: HTMLElement | null = null;
    let timer = 0;
    let disposed = false;

    // The shared metal ring. Created on first use.
    const ring = document.createElement('span');
    ring.className = 'metal-ring';
    ring.setAttribute('aria-hidden', 'true');
    const ringSurface = document.createElement('span');
    ring.appendChild(ringSurface);
    let metal: { setSpeed: (speed?: number) => void; dispose: () => void } | null = null;
    let metalFailed = false;

    const startMetal = async () => {
      if (metal || metalFailed) return;
      try {
        if (!document.createElement('canvas').getContext('webgl2')) throw new Error('no webgl2');
        const { ShaderMount, liquidMetalFragmentShader, getShaderColorFromString } = await import('@paper-design/shaders');
        if (disposed || metal) return;
        metal = new ShaderMount(
          ringSurface,
          liquidMetalFragmentShader,
          {
            u_colorBack: getShaderColorFromString('#0a2414'),
            u_colorTint: getShaderColorFromString('#35c46f'),
            u_repetition: 4,
            u_softness: 0.5,
            u_shiftRed: 0.12,
            u_shiftBlue: 0.04,
            u_distortion: 0,
            u_contour: 0,
            u_angle: 45,
            u_shape: 0,
            u_isImage: false,
            u_fit: 0,
            u_scale: 1,
            u_rotation: 0,
            u_originX: 0.5,
            u_originY: 0.5,
            u_offsetX: 0,
            u_offsetY: 0,
            u_worldWidth: 0,
            u_worldHeight: 0,
          },
          undefined,
          reducedMotion.matches ? 0 : 1,
        );
        if (active) active.classList.add('metal-live');
      } catch {
        metalFailed = true; // keep the CSS ring
      }
    };

    const deactivate = () => {
      window.clearInterval(timer);
      timer = 0;
      if (active) active.classList.remove('metal-live', 'paint-live');
      ring.remove();
      metal?.setSpeed(0);
      const old = layer;
      if (old) {
        old.style.opacity = '0';
        window.setTimeout(() => old.remove(), 380);
      }
      active = null;
      layer = null;
    };

    const activate = (button: HTMLElement) => {
      if (button === active) return;
      deactivate();
      if (button.matches(':disabled, [aria-disabled="true"]')) return;
      active = button;
      button.classList.add('paint-live');

      const paint = document.createElement('span');
      paint.className = 'paint-layer';
      paint.setAttribute('aria-hidden', 'true');
      button.appendChild(paint);
      layer = paint;

      button.appendChild(ring);
      if (metal) {
        button.classList.add('metal-live');
        metal.setSpeed(reducedMotion.matches ? 0 : 1);
      } else {
        void startMetal();
      }

      const { width, height } = button.getBoundingClientRect();
      // More paint for bigger buttons, within reason.
      const density = Math.min(3, Math.max(1, (width * height) / 9000));
      if (reducedMotion.matches) {
        throwPaint(paint, width, height, Math.round(26 * density));
        return;
      }
      const started = performance.now();
      throwPaint(paint, width, height, Math.round(5 * density)); // the first handful lands at once
      timer = window.setInterval(() => {
        const elapsed = performance.now() - started;
        if (elapsed > THROW_MS || paint.childElementCount > MAX_SPECKS) {
          window.clearInterval(timer);
          timer = 0;
          return;
        }
        // Fast at first, easing off towards the end of the five seconds.
        const rate = (elapsed < 1200 ? 1.0 : elapsed < 3200 ? 0.5 : 0.3) * density;
        const count = Math.floor(rate) + (Math.random() < rate % 1 ? 1 : 0);
        if (count > 0) throwPaint(paint, width, height, count);
      }, TICK_MS);
    };

    const buttonOf = (target: EventTarget | null) =>
      target instanceof Element ? target.closest<HTMLElement>(SELECTOR) : null;

    const onOver = (event: PointerEvent) => {
      const button = buttonOf(event.target);
      if (button) activate(button);
    };
    const onOut = (event: PointerEvent) => {
      if (active && !(event.relatedTarget instanceof Node && active.contains(event.relatedTarget))) {
        if (!active.matches(':focus-visible')) deactivate();
      }
    };
    const onFocusIn = (event: FocusEvent) => {
      const button = buttonOf(event.target);
      if (button && button.matches(':focus-visible')) activate(button);
    };
    const onFocusOut = () => {
      if (active && !active.matches(':hover')) deactivate();
    };

    document.addEventListener('pointerover', onOver);
    document.addEventListener('pointerout', onOut);
    document.addEventListener('focusin', onFocusIn);
    document.addEventListener('focusout', onFocusOut);

    return () => {
      disposed = true;
      deactivate();
      metal?.dispose();
      document.removeEventListener('pointerover', onOver);
      document.removeEventListener('pointerout', onOut);
      document.removeEventListener('focusin', onFocusIn);
      document.removeEventListener('focusout', onFocusOut);
    };
  }, []);

  return null;
}
