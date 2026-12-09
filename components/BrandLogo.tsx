'use client';

import { useEffect, useRef, useState } from 'react';
import { Anton } from 'next/font/google';

// The logo is the name itself. The letters are a window onto a waving flag (green and
// white stripes, white stars on gold), and the Rocky Mountains stand behind the words.

const anton = Anton({ weight: '400', subsets: ['latin'], display: 'swap' });

const NAME = 'Their Names Carry On';
const LINES = ['THEIR NAMES', 'CARRY ON'];
const GREEN = '#1E5631';
const GOLD = '#BA8E1E';
const WHITE = '#FFFFFF';
const LINE_GAP = 0.16; // space between the two lines, as a share of the capital height
const FALLBACK_ASPECT = 2.5;

const COLS = 72;
const ROWS = 24;

const VERTEX_SHADER = `
attribute vec2 a_uv;
uniform float u_time;
varying vec2 v_tex;
varying float v_slope;
void main() {
  float x = a_uv.x;
  float y = a_uv.y;
  float amp = 0.45 + 0.55 * x;
  float p1 = x * 7.0 - u_time * 2.6 + y * 1.4;
  float p2 = x * 12.5 - u_time * 3.9 - y * 2.2 + 1.3;
  float p3 = x * 3.2 - u_time * 1.5 + y * 0.6;
  float z = amp * (0.55 * sin(p1) + 0.22 * sin(p2) + 0.35 * sin(p3));
  v_slope = amp * (3.85 * cos(p1) + 2.75 * cos(p2) + 1.12 * cos(p3));
  // The cloth overscans the canvas so its moving edges never show inside the letters.
  vec2 pos = (a_uv - 0.5) * vec2(2.3, -2.3);
  pos.y += z * 0.07;
  pos.x += z * 0.012;
  v_tex = (a_uv - 0.5) * 1.15 + 0.5;
  gl_Position = vec4(pos, 0.0, 1.0);
}`;

const FRAGMENT_SHADER = `
precision mediump float;
uniform sampler2D u_flag;
uniform sampler2D u_mask;
uniform vec2 u_resolution;
varying vec2 v_tex;
varying float v_slope;
void main() {
  vec3 color = texture2D(u_flag, v_tex).rgb;
  float light = clamp(1.0 - v_slope * 0.06, 0.5, 1.22);
  float sheen = pow(max(0.0, -v_slope * 0.13), 3.0) * 0.22;
  vec2 screen = gl_FragCoord.xy / u_resolution;
  float mask = texture2D(u_mask, vec2(screen.x, 1.0 - screen.y)).a;
  gl_FragColor = vec4((color * light + sheen) * mask, mask);
}`;

/** Width-to-height ratio of the two-line name, and the metrics needed to draw it. */
function measureName(ctx: CanvasRenderingContext2D, family: string) {
  ctx.font = `200px ${family}`;
  const top = ctx.measureText(LINES[0]);
  const capHeight = top.actualBoundingBoxAscent || 150;
  return { width: top.width, capHeight, aspect: top.width / (capHeight * (2 + LINE_GAP)) };
}

/** The name in solid letters, both lines set to the same width. Used as the flag's stencil. */
function drawMask(mask: HTMLCanvasElement, family: string) {
  const ctx = mask.getContext('2d');
  if (!ctx) return;
  const base = measureName(ctx, family);
  const scale = mask.width / base.width;
  const capHeight = base.capHeight * scale;
  ctx.clearRect(0, 0, mask.width, mask.height);
  ctx.font = `${200 * scale}px ${family}`;
  ctx.fillStyle = '#fff';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText(LINES[0], 0, capHeight);
  // Second line: spread the letters so it ends flush with the first.
  const letters = LINES[1].split('');
  const widths = letters.map((letter) => ctx.measureText(letter).width);
  const natural = widths.reduce((sum, w) => sum + w, 0);
  const spacing = (mask.width - natural) / (letters.length - 1);
  let x = 0;
  letters.forEach((letter, i) => {
    ctx.fillText(letter, x, mask.height);
    x += widths[i] + spacing;
  });
}

/** The flag, drawn to fill the whole name: 13 stripes, 50 stars on a gold field. */
function drawFlag(aspect: number, size: number) {
  const flag = document.createElement('canvas');
  flag.width = size;
  flag.height = size / 2;
  const ctx = flag.getContext('2d');
  if (!ctx) return flag;
  ctx.scale(flag.width / aspect, flag.height); // work in units of the name's height
  ctx.fillStyle = WHITE;
  ctx.fillRect(0, 0, aspect, 1);
  ctx.fillStyle = GREEN;
  for (let i = 0; i < 13; i += 2) ctx.fillRect(0, i / 13, aspect, 1 / 13 + 0.001);
  const fieldWidth = aspect * 0.4;
  const fieldHeight = 0.5; // ends in the gap between the two lines, so the wave never drags gold into line two
  ctx.fillStyle = GOLD;
  ctx.fillRect(0, 0, fieldWidth, fieldHeight);
  const stepX = fieldWidth / 12;
  const stepY = fieldHeight / 10;
  const radius = Math.min(stepX, stepY) * 0.6;
  ctx.fillStyle = WHITE;
  ctx.beginPath();
  for (let row = 1; row <= 9; row += 1) {
    for (let col = 1; col <= 11; col += 1) {
      if ((row + col) % 2 !== 0) continue;
      for (let point = 0; point < 10; point += 1) {
        const angle = -Math.PI / 2 + (point * Math.PI) / 5;
        const r = point % 2 ? radius * 0.382 : radius;
        const px = col * stepX + r * Math.cos(angle);
        const py = row * stepY + r * Math.sin(angle);
        if (point === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
    }
  }
  ctx.fill();
  return flag;
}

function compile(gl: WebGLRenderingContext, type: number, source: string) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  return gl.getShaderParameter(shader, gl.COMPILE_STATUS) ? shader : null;
}

interface Renderer {
  render: (time: number) => void;
  /** Call after the stencil canvas has been redrawn (e.g. on resize). */
  maskChanged: () => void;
}

function createGlRenderer(canvas: HTMLCanvasElement, flag: HTMLCanvasElement, mask: HTMLCanvasElement): Renderer | null {
  const gl = canvas.getContext('webgl', { alpha: true, antialias: true, premultipliedAlpha: true });
  if (!gl) return null;
  const vs = compile(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
  const fs = compile(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
  const program = gl.createProgram();
  if (!vs || !fs || !program) return null;
  gl.attachShader(program, vs);
  gl.attachShader(program, fs);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);

  const uv = new Float32Array((COLS + 1) * (ROWS + 1) * 2);
  for (let r = 0, i = 0; r <= ROWS; r += 1) {
    for (let c = 0; c <= COLS; c += 1, i += 2) {
      uv[i] = c / COLS;
      uv[i + 1] = r / ROWS;
    }
  }
  const index = new Uint16Array(COLS * ROWS * 6);
  for (let r = 0, k = 0; r < ROWS; r += 1) {
    for (let c = 0; c < COLS; c += 1, k += 6) {
      const a = r * (COLS + 1) + c;
      const b = a + COLS + 1;
      index.set([a, b, a + 1, a + 1, b, b + 1], k);
    }
  }
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, uv, gl.STATIC_DRAW);
  const aUv = gl.getAttribLocation(program, 'a_uv');
  gl.enableVertexAttribArray(aUv);
  gl.vertexAttribPointer(aUv, 2, gl.FLOAT, false, 0, 0);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, index, gl.STATIC_DRAW);

  const clamp = () => {
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  };
  gl.activeTexture(gl.TEXTURE0);
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, flag);
  gl.generateMipmap(gl.TEXTURE_2D);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
  clamp();
  gl.activeTexture(gl.TEXTURE1);
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  clamp();

  gl.uniform1i(gl.getUniformLocation(program, 'u_flag'), 0);
  gl.uniform1i(gl.getUniformLocation(program, 'u_mask'), 1);
  const uTime = gl.getUniformLocation(program, 'u_time');
  const uResolution = gl.getUniformLocation(program, 'u_resolution');
  gl.clearColor(0, 0, 0, 0);

  return {
    maskChanged: () => {
      gl.activeTexture(gl.TEXTURE1);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, mask);
    },
    render: (time) => {
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform1f(uTime, time);
      gl.uniform2f(uResolution, canvas.width, canvas.height);
      gl.drawElements(gl.TRIANGLES, index.length, gl.UNSIGNED_SHORT, 0);
    },
  };
}

// Used where WebGL is unavailable: the same waves, drawn as thin vertical strips of the
// flag that are shifted and tinted by their slope, then cut to the shape of the letters.
function create2dRenderer(canvas: HTMLCanvasElement, flag: HTMLCanvasElement, mask: HTMLCanvasElement): Renderer | null {
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;
  return {
    maskChanged: () => undefined,
    render: (time) => {
      const { width, height } = canvas;
      const strip = Math.max(1, Math.round(width / 420));
      const count = Math.ceil(width / strip);
      ctx.globalCompositeOperation = 'source-over';
      ctx.clearRect(0, 0, width, height);
      for (let i = 0; i < count; i += 1) {
        const x = (i / count - 0.5) / 1.15 + 0.5; // position on the overscanned cloth
        const amp = 0.45 + 0.55 * x;
        const p1 = x * 7.0 - time * 2.6 + 0.7;
        const p2 = x * 12.5 - time * 3.9 + 0.2;
        const p3 = x * 3.2 - time * 1.5 + 0.3;
        const z = amp * (0.55 * Math.sin(p1) + 0.22 * Math.sin(p2) + 0.35 * Math.sin(p3));
        const slope = amp * (3.85 * Math.cos(p1) + 2.75 * Math.cos(p2) + 1.12 * Math.cos(p3));
        const dx = i * strip;
        const dy = -height * 0.075 - z * 0.035 * height;
        ctx.drawImage(flag, (i / count) * flag.width, 0, flag.width / count, flag.height, dx, dy, strip + 0.6, height * 1.15);
        const light = Math.min(1.22, Math.max(0.5, 1 - slope * 0.06));
        ctx.fillStyle = light < 1 ? `rgba(0,0,0,${1 - light})` : `rgba(255,255,255,${(light - 1) * 0.9})`;
        ctx.fillRect(dx, 0, strip + 0.6, height);
      }
      ctx.globalCompositeOperation = 'destination-in';
      ctx.drawImage(mask, 0, 0, width, height);
    },
  };
}

// The Front Range as it looks from Colorado Springs, facing west: Cheyenne Mountain low on
// the left, Almagre and then the broad snow-covered dome of Pikes Peak in the middle with
// Cameron Cone in front of it, and the long flat Rampart Range running off to the right.
// Blue with distance, the way the range reads from town.
function Mountains() {
  const fade = 'linear-gradient(90deg, transparent, #000 14%, #000 86%, transparent)';
  return (
    <svg
      viewBox="0 0 1000 620"
      preserveAspectRatio="none"
      className="absolute inset-0 h-full w-full"
      style={{ maskImage: fade, WebkitMaskImage: fade }}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="tnco-glow" cx="52%" cy="30%" r="55%">
          <stop offset="0" stopColor="#C9A227" stopOpacity="0.24" />
          <stop offset="1" stopColor="#C9A227" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="tnco-far" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0.1" stopColor="#6C8FBA" />
          <stop offset="0.5" stopColor="#35557F" />
          <stop offset="0.8" stopColor="#152A45" />
        </linearGradient>
        <linearGradient id="tnco-snow" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="66" y2="152">
          <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.95" />
          <stop offset="0.45" stopColor="#FFFFFF" stopOpacity="0.7" />
          <stop offset="1" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="tnco-mid" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0.32" stopColor="#2B4A72" />
          <stop offset="0.75" stopColor="#0F1F35" />
        </linearGradient>
        <linearGradient id="tnco-near" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0.55" stopColor="#10223A" />
          <stop offset="1" stopColor="#000000" />
        </linearGradient>
      </defs>
      <rect width="1000" height="620" fill="url(#tnco-glow)" />
      {/* Pikes Peak massif, Almagre to its left, Rampart Range to its right */}
      <path
        d="M0 620V236l40-6 38-9 34-4 30-10 34-6 30-14 26-6 28-16 24-4 22-10 20 2 18 8 16 12 14-4 16-18 18-14 16-22 18-12 16-20 20-10 18-6 22 1 20 6 18 10 16 14 20 8 18 14 22 10 20 16 24 8 22 14 26 8 26 12 30 4 28 8 34 2 36 4 40-2 36 4H1000V620z"
        fill="url(#tnco-far)"
      />
      {/* Snow above treeline on Pikes Peak, thinning out downhill */}
      <path
        d="M436 139l14-18 16-20 20-10 18-6 22 1 20 6 18 10 16 14 20 8 18 14 22 10 14 11-18 4-14-9-10 16-16-18-12 22-16-26-12 24-16-28-12 26-16-22-12 24-16-16-12 18-14-10-10 12z"
        fill="url(#tnco-snow)"
      />
      {/* Front-range foothills: Cheyenne Mountain (left) and Cameron Cone (centre) */}
      <path
        d="M0 620V300l36-18 40-26 36-20 30-10 36-4 34 4 28 14 30 18 30 10 28-8 30-20 26-22 22-6 20 14 24 20 30 12 34 4 30-12 30-10 28 6 30 12 36 8 40-6 44 4 46 8 44-2 40 6H1000V620z"
        fill="url(#tnco-mid)"
        transform="translate(0 -28)"
      />
      {/* Low hills at the edge of town */}
      <path
        d="M0 620V372l70-22 80 10 90-24 90 18 100-26 90 20 100-16 90 22 90-18 100 16 100-14H1000V620z"
        fill="url(#tnco-near)"
      />
    </svg>
  );
}

interface Props {
  className?: string;
}

export default function BrandLogo({ className = '' }: Props) {
  const boxRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [aspect, setAspect] = useState(FALLBACK_ASPECT);
  const [live, setLive] = useState(false);
  // Only the web font itself: next/font's metric fallback is a local face that may be missing.
  const family = anton.style.fontFamily.split(',')[0];

  useEffect(() => {
    const box = boxRef.current;
    const canvas = canvasRef.current;
    if (!box || !canvas) return undefined;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const mask = document.createElement('canvas');
    let renderer: Renderer | null = null;
    let disposed = false;
    let onScreen = true;
    let frame = 0;
    const started = performance.now();

    const loop = () => {
      frame = 0;
      if (disposed || !renderer) return;
      renderer.render(reducedMotion.matches ? 1.2 : (performance.now() - started) / 1000);
      if (onScreen && !document.hidden && !reducedMotion.matches) {
        frame = requestAnimationFrame(loop);
      }
    };

    const kick = () => {
      if (!frame) frame = requestAnimationFrame(loop);
    };

    const resize = () => {
      if (!renderer) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = Math.max(1, Math.round(box.clientWidth * dpr));
      const height = Math.max(1, Math.round(box.clientHeight * dpr));
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
        mask.width = width;
        mask.height = height;
        drawMask(mask, family);
        renderer.maskChanged();
      }
      kick();
    };

    // The stencil must be drawn in the real typeface, so wait for it before starting.
    document.fonts
      .load(`200px ${family}`, LINES.join(''))
      .catch(() => [])
      .then(() => {
      if (disposed) return;
      const probe = document.createElement('canvas').getContext('2d');
      if (!probe) return;
      const measured = measureName(probe, family).aspect;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      let size = 256;
      while (size < box.clientWidth * dpr && size < 2048) size *= 2;
      const flag = drawFlag(measured, size);
      renderer = createGlRenderer(canvas, flag, mask) || create2dRenderer(canvas, flag, mask);
      if (!renderer) return;
      setAspect(measured);
      setLive(true);
      requestAnimationFrame(resize);
    });

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(box);
    const viewObserver = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      if (onScreen) kick();
    });
    viewObserver.observe(box);
    const onLost = (event: Event) => {
      event.preventDefault();
      disposed = true;
      setLive(false);
    };
    document.addEventListener('visibilitychange', kick);
    reducedMotion.addEventListener('change', kick);
    canvas.addEventListener('webglcontextlost', onLost);

    return () => {
      disposed = true;
      if (frame) cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      viewObserver.disconnect();
      document.removeEventListener('visibilitychange', kick);
      reducedMotion.removeEventListener('change', kick);
      canvas.removeEventListener('webglcontextlost', onLost);
    };
  }, [family]);

  const viewWidth = aspect * 100;

  return (
    <div className={`relative aspect-[1000/620] ${className}`} role="img" aria-label={NAME}>
      <Mountains />
      <div
        ref={boxRef}
        className="absolute bottom-[5%] left-[5%] right-[5%]"
        style={{ aspectRatio: String(aspect), filter: 'drop-shadow(0 0 0.06em #000) drop-shadow(0 0.08em 0.18em rgba(0,0,0,0.9))' }}
      >
        <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
        {/* Plain white lettering: shown until the flag is running, and kept if it cannot run. */}
        {!live && (
          <svg viewBox={`0 0 ${viewWidth} 100`} className="absolute inset-0 h-full w-full" aria-hidden="true">
            <g fill={WHITE} fontFamily={family} fontSize="53">
              <text x="0" y="46" textLength={viewWidth} lengthAdjust="spacingAndGlyphs">{LINES[0]}</text>
              <text x="0" y="100" textLength={viewWidth} lengthAdjust="spacing">{LINES[1]}</text>
            </g>
          </svg>
        )}
      </div>
    </div>
  );
}
