'use client';

import { useEffect, useRef, useState } from 'react';

const FLAG_SRC = '/images/brand/their-names-carry-on-flag.svg';
const FLAG_LABEL =
  'American flag with forest green and white stripes and white stars on a gold field, waving in the wind';

// The cloth is a flat grid of triangles. The vertex shader pushes it around with a few
// travelling waves that grow from the hoist (pinned edge) to the fly (free edge), and
// hands the slope of the cloth to the fragment shader so folds catch light and shadow.
const COLS = 72;
const ROWS = 28;

const VERTEX_SHADER = `
attribute vec2 a_uv;
uniform float u_time;
varying vec2 v_uv;
varying float v_slope;
void main() {
  float x = a_uv.x;
  float y = a_uv.y;
  float amp = smoothstep(0.0, 0.25, x) * (0.35 + 0.65 * x);
  float p1 = x * 7.0 - u_time * 2.6 + y * 1.4;
  float p2 = x * 12.5 - u_time * 3.9 - y * 2.2 + 1.3;
  float p3 = x * 3.2 - u_time * 1.5 + y * 0.6;
  float z = amp * (0.55 * sin(p1) + 0.22 * sin(p2) + 0.35 * sin(p3));
  v_slope = amp * (3.85 * cos(p1) + 2.75 * cos(p2) + 1.12 * cos(p3));
  vec2 pos = vec2(mix(-0.94, 0.90, x), (0.5 - y) * 1.6);
  pos.y += z * 0.085 - x * x * 0.035;
  pos.x += z * 0.012 - amp * 0.018;
  v_uv = a_uv;
  gl_Position = vec4(pos, 0.0, 1.0);
}`;

const FRAGMENT_SHADER = `
precision mediump float;
uniform sampler2D u_tex;
varying vec2 v_uv;
varying float v_slope;
void main() {
  vec3 color = texture2D(u_tex, v_uv).rgb;
  float light = clamp(1.0 - v_slope * 0.06, 0.5, 1.22);
  float sheen = pow(max(0.0, -v_slope * 0.13), 3.0) * 0.22;
  gl_FragColor = vec4(color * light + sheen, 1.0);
}`;

function buildMesh() {
  const uv = new Float32Array((COLS + 1) * (ROWS + 1) * 2);
  let i = 0;
  for (let r = 0; r <= ROWS; r += 1) {
    for (let c = 0; c <= COLS; c += 1) {
      uv[i] = c / COLS;
      uv[i + 1] = r / ROWS;
      i += 2;
    }
  }
  const index = new Uint16Array(COLS * ROWS * 6);
  let k = 0;
  for (let r = 0; r < ROWS; r += 1) {
    for (let c = 0; c < COLS; c += 1) {
      const a = r * (COLS + 1) + c;
      const b = a + COLS + 1;
      index.set([a, b, a + 1, a + 1, b, b + 1], k);
      k += 6;
    }
  }
  return { uv, index };
}

function compile(gl: WebGLRenderingContext, type: number, source: string) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  return gl.getShaderParameter(shader, gl.COMPILE_STATUS) ? shader : null;
}

type Renderer = (time: number) => void;

function createGlRenderer(canvas: HTMLCanvasElement, raster: HTMLCanvasElement): Renderer | null {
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

  const mesh = buildMesh();
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, mesh.uv, gl.STATIC_DRAW);
  const aUv = gl.getAttribLocation(program, 'a_uv');
  gl.enableVertexAttribArray(aUv);
  gl.vertexAttribPointer(aUv, 2, gl.FLOAT, false, 0, 0);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, mesh.index, gl.STATIC_DRAW);

  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, raster);
  gl.generateMipmap(gl.TEXTURE_2D);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);

  const uTime = gl.getUniformLocation(program, 'u_time');
  gl.clearColor(0, 0, 0, 0);
  return (time) => {
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniform1f(uTime, time);
    gl.drawElements(gl.TRIANGLES, mesh.index.length, gl.UNSIGNED_SHORT, 0);
  };
}

// Used where WebGL is unavailable: the same waves as the shader, drawn as thin vertical
// strips of the flag, each shifted and then tinted darker or lighter by its slope.
function create2dRenderer(canvas: HTMLCanvasElement, raster: HTMLCanvasElement): Renderer | null {
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;
  return (time) => {
    const { width, height } = canvas;
    const strip = Math.max(1, Math.round(width / 420));
    const count = Math.ceil((width * 0.92) / strip);
    const flagHeight = height * 0.8;
    ctx.clearRect(0, 0, width, height);
    for (let i = 0; i < count; i += 1) {
      const x = i / count;
      const ramp = Math.min(1, x / 0.25);
      const amp = ramp * ramp * (3 - 2 * ramp) * (0.35 + 0.65 * x);
      const p1 = x * 7.0 - time * 2.6 + 0.7;
      const p2 = x * 12.5 - time * 3.9 + 0.2;
      const p3 = x * 3.2 - time * 1.5 + 0.3;
      const z = amp * (0.55 * Math.sin(p1) + 0.22 * Math.sin(p2) + 0.35 * Math.sin(p3));
      const slope = amp * (3.85 * Math.cos(p1) + 2.75 * Math.cos(p2) + 1.12 * Math.cos(p3));
      const dx = (0.03 + 0.92 * x + (z * 0.012 - amp * 0.018) / 2) * width;
      const dy = height * 0.1 - ((z * 0.085 - x * x * 0.035) * height) / 2;
      ctx.drawImage(raster, x * raster.width, 0, raster.width / count, raster.height, dx, dy, strip + 0.6, flagHeight);
      const light = Math.min(1.22, Math.max(0.5, 1 - slope * 0.06));
      ctx.fillStyle = light < 1 ? `rgba(0,0,0,${1 - light})` : `rgba(255,255,255,${(light - 1) * 0.9})`;
      ctx.fillRect(dx, dy, strip + 0.6, flagHeight);
    }
  };
}

interface Props {
  className?: string;
  /** Set when the flag sits next to text that already names it (e.g. inside the logo link). */
  decorative?: boolean;
}

export default function WavingFlag({ className = '', decorative = false }: Props) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [live, setLive] = useState(false);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return undefined;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let render: Renderer | null = null;
    let disposed = false;
    let onScreen = true;
    let frame = 0;
    const started = performance.now();

    const loop = () => {
      frame = 0;
      if (disposed || !render) return;
      render(reducedMotion.matches ? 1.2 : (performance.now() - started) / 1000);
      if (onScreen && !document.hidden && !reducedMotion.matches) {
        frame = requestAnimationFrame(loop);
      }
    };

    const kick = () => {
      if (!frame) frame = requestAnimationFrame(loop);
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = Math.max(1, Math.round(wrap.clientWidth * dpr));
      const height = Math.max(1, Math.round(wrap.clientHeight * dpr));
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
      }
      kick();
    };

    // Rasterise the SVG flag into a power-of-two canvas so the texture can be mip-mapped
    // (keeps the 50 stars clean when the flag is drawn small, as in the header).
    const image = new Image();
    image.onload = () => {
      if (disposed) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      let size = 256;
      while (size < wrap.clientWidth * dpr && size < 2048) size *= 2;
      const raster = document.createElement('canvas');
      raster.width = size;
      raster.height = size / 2;
      const ctx = raster.getContext('2d');
      if (!ctx) return;
      ctx.drawImage(image, 0, 0, raster.width, raster.height);
      render = createGlRenderer(canvas, raster) || create2dRenderer(canvas, raster);
      if (!render) return;
      resize();
      setLive(true);
    };
    image.src = FLAG_SRC;

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(wrap);
    const viewObserver = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      if (onScreen) kick();
    });
    viewObserver.observe(wrap);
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
  }, []);

  return (
    <div
      ref={wrapRef}
      className={`relative aspect-[1.652] ${className}`}
      role={decorative ? undefined : 'img'}
      aria-label={decorative ? undefined : FLAG_LABEL}
      aria-hidden={decorative ? true : undefined}
    >
      {/* Flat flag: shown until the live canvas is running, and kept if no canvas renderer is available. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={FLAG_SRC}
        alt=""
        className={`absolute left-[3%] top-[10%] h-[80%] w-[92%] transition-opacity duration-300 ${
          live ? 'opacity-0' : 'opacity-100'
        }`}
      />
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
    </div>
  );
}
