import {useEffect, useId, useRef, useState, type PointerEvent} from 'react';
import {faces, person} from '../content';
import {NativeDialog} from './NativeDialog';
import {CheckIcon, CloseIcon, FlipIcon, MailIcon} from './Icons';

const VERT_SRC = `#version 300 es
in vec2 a_pos;
out vec2 v_uv;
void main() {
  v_uv = a_pos * 0.5 + 0.5;
  gl_Position = vec4(a_pos, 0.0, 1.0);
}
`;

// Four-layer holographic card shader inspired by EverettFish/holo-card-studio:
// Layer 0: Deep recessed cobalt/carbon blueprint background
// Layer 1: Glowing geometric lineart & orbital ring
// Layer 2: Floating foreground RGBA subject cutout with inverse depth parallax
// Layer 3: View-angle rainbow diffraction foil + Voronoi starlight + brushed gold bevel
const FRAG_SRC = `#version 300 es
precision highp float;

in vec2 v_uv;
out vec4 outColor;

uniform sampler2D u_subject;
uniform vec2 u_tilt;      // [-1, 1] x/y tilt angle
uniform float u_time;
uniform float u_depth;    // parallax depth multiplier
uniform float u_holo;     // rainbow holo foil intensity
uniform float u_sparkle;  // voronoi starlight intensity
uniform float u_aspect;   // card width / height

// Compact 2D hash for Voronoi starlight
vec2 hash22(vec2 p) {
  p = vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)));
  return fract(sin(p) * 43758.5453123);
}

// Iridescent rainbow spectrum driven by viewing angle phase
vec3 rainbow(float t) {
  vec3 c = 0.5 + 0.5 * cos(6.28318 * (t + vec3(0.0, 0.33, 0.67)));
  return c;
}

// Voronoi micro-sparkle glints that flash only at specific viewing angles
float voronoiSparkle(vec2 uv, vec2 tilt, float scale) {
  vec2 st = uv * scale;
  vec2 i = floor(st);
  vec2 f = fract(st);
  float best = 0.0;
  for (int y = -1; y <= 1; y++) {
    for (int x = -1; x <= 1; x++) {
      vec2 neighbor = vec2(float(x), float(y));
      vec2 h = hash22(i + neighbor);
      vec2 point = neighbor + 0.15 + 0.7 * h - f;
      float d = length(point);
      // Angular response so each grain catches light at a different tilt angle
      vec2 grainDir = normalize(h * 2.0 - 1.0 + 0.001);
      float angleMatch = pow(max(0.0, dot(grainDir, normalize(tilt + vec2(0.001, 0.15)))), 7.0);
      float star = exp(-d * d * 42.0) * angleMatch * (0.45 + 0.55 * sin(u_time * 2.6 + h.x * 20.0));
      best = max(best, star);
    }
  }
  return best;
}

float sdRoundedBox(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return min(max(q.x, q.y), 0.0) + length(max(q, 0.0)) - r;
}

void main() {
  vec2 uv = v_uv;
  // Flip Y so top = 0 for image sampling
  vec2 imgUv = vec2(uv.x, 1.0 - uv.y);
  vec2 p = (uv - 0.5) * vec2(u_aspect, 1.0);

  // --- LAYER 0: Recessed deep architectural background (moves WITH tilt) ---
  vec2 bgUv = uv - u_tilt * (0.048 * u_depth);
  vec2 bgP = (bgUv - 0.5) * vec2(u_aspect, 1.0);
  float radial = length(bgP - vec2(0.0, 0.06));
  vec3 bgCol = mix(vec3(0.07, 0.11, 0.25), vec3(0.035, 0.042, 0.07), smoothstep(0.05, 0.68, radial));

  // Fine technical blueprint grid in deep layer
  vec2 grid = abs(fract(bgUv * vec2(12.0, 16.0) - 0.5) - 0.5) / fwidth(bgUv * vec2(12.0, 16.0));
  float gridLine = 1.0 - min(min(grid.x, grid.y), 1.0);
  bgCol += vec3(0.24, 0.39, 0.96) * gridLine * 0.14;

  // Diagonal micro-diffraction ribs in deep layer
  float diag = sin((bgUv.x * 36.0 + bgUv.y * 22.0) + dot(u_tilt, vec2(8.0, 5.0)));
  bgCol += rainbow(bgUv.x * 0.65 + bgUv.y * 0.45 + u_tilt.x * 0.55 - u_tilt.y * 0.35) * (0.08 + 0.05 * diag) * u_holo;

  // --- LAYER 1: Mid-depth luminous cobalt disc & orbital lineart ---
  vec2 midUv = uv - u_tilt * (0.014 * u_depth);
  vec2 midP = (midUv - 0.5) * vec2(u_aspect, 1.0) - vec2(0.0, 0.06);
  float discDist = length(midP);
  float discFill = smoothstep(0.275, 0.268, discDist);
  float goldRing = smoothstep(0.011, 0.002, abs(discDist - 0.274));
  float outerOrbit = smoothstep(0.0035, 0.0005, abs(discDist - 0.315));
  float crossTick = (smoothstep(0.002, 0.0, abs(midP.x)) * step(0.295, discDist) * step(discDist, 0.335))
                  + (smoothstep(0.002, 0.0, abs(midP.y)) * step(0.295, discDist) * step(discDist, 0.335));

  vec3 col = mix(bgCol, vec3(0.184, 0.294, 0.941), discFill * 0.92);
  // Subtle inner holo sheen inside the cobalt disc
  col += rainbow(midP.x * 1.4 + midP.y + u_tilt.x * 0.9) * discFill * 0.12 * u_holo;
  // Luminous gold orbital ring + precision ticks
  vec3 goldCol = vec3(0.96, 0.75, 0.20) + rainbow(uv.x + u_tilt.x * 0.8) * 0.22 * u_holo;
  col = mix(col, goldCol, clamp(goldRing * 0.92 + outerOrbit * 0.38 + crossTick * 0.45, 0.0, 1.0));

  // --- LAYER 2: Pop-out foreground 3D IP Subject (moves OPPOSITE to background for true 3D depth) ---
  vec2 subjUv = imgUv + u_tilt * (0.042 * u_depth);
  // Fit subject neatly inside the upper-center portrait circle
  vec2 portraitUv = (subjUv - vec2(0.5, 0.44)) / vec2(0.76, 0.58) + 0.5;
  vec4 subj = vec4(0.0);
  if (portraitUv.x >= 0.0 && portraitUv.x <= 1.0 && portraitUv.y >= 0.0 && portraitUv.y <= 1.0) {
    subj = texture(u_subject, portraitUv);
  }
  // Soft drop shadow cast by floating subject onto mid layer
  vec2 shadowUv = portraitUv - vec2(u_tilt.x * 0.045, -u_tilt.y * 0.045) - vec2(0.0, 0.015);
  float shadowA = 0.0;
  if (shadowUv.x >= 0.0 && shadowUv.x <= 1.0 && shadowUv.y >= 0.0 && shadowUv.y <= 1.0) {
    shadowA = texture(u_subject, shadowUv).a;
  }
  // Mask subject cleanly at the lower arc of the disc so bust sits inside the collectible frame
  float lowerMask = smoothstep(0.76, 0.67, subjUv.y);
  float subjAlpha = subj.a * lowerMask;
  col *= 1.0 - shadowA * lowerMask * 0.36 * (1.0 - subjAlpha);
  col = mix(col, subj.rgb, subjAlpha);

  // Subtle rim light on the subject edges driven by tilt
  float rim = subjAlpha * (1.0 - smoothstep(0.0, 0.14, abs(length(midP) - 0.25)));
  col += vec3(0.65, 0.78, 1.0) * rim * 0.14 * length(u_tilt);

  // --- LAYER 3: Full-surface Holo Diffraction Foil + Voronoi Starlight + Metallic Border ---
  float phase = uv.x * 1.15 - uv.y * 0.85 + dot(u_tilt, vec2(1.1, 0.85));
  float holoBand = pow(0.5 + 0.5 * sin(phase * 11.0), 3.0);
  vec3 foil = rainbow(phase * 0.9 + u_time * 0.04);
  // Apply holographic foil strongly to background/frame and delicately over subject
  float foilMask = mix(0.36, 0.11, subjAlpha);
  col += foil * (0.42 + 0.58 * holoBand) * foilMask * u_holo;

  // Voronoi starlight sparkles
  float sp1 = voronoiSparkle(uv + u_tilt * 0.02, u_tilt, 26.0);
  float sp2 = voronoiSparkle(uv * 1.3 - u_tilt * 0.015 + 3.1, u_tilt.yx, 42.0);
  vec3 starCol = mix(vec3(1.0, 0.96, 0.85), rainbow(uv.x + uv.y + u_tilt.x), 0.55);
  col += starCol * (sp1 * 1.35 + sp2 * 0.9) * u_sparkle * mix(1.0, 0.35, subjAlpha);

  // Specular moving glass highlight sweep
  vec2 lightPos = vec2(0.5 + u_tilt.x * 0.42, 0.5 - u_tilt.y * 0.42);
  float spec = exp(-dot(uv - lightPos, uv - lightPos) * 8.5);
  col += vec3(1.0, 0.98, 0.95) * spec * 0.22;

  // Crisp metallic gold/holographic inner frame bezel
  float boxD = sdRoundedBox(p, vec2(u_aspect * 0.465, 0.465), 0.045);
  float innerBezel = smoothstep(0.0045, 0.001, abs(boxD));
  vec3 bezelCol = mix(vec3(0.95, 0.78, 0.32), rainbow(uv.x * 1.5 + uv.y + u_tilt.x * 1.2), 0.45 * u_holo);
  col = mix(col, bezelCol, innerBezel * 0.85);

  // Bottom dark legibility vignette for surface typography layer
  float bottomGrad = smoothstep(0.42, 0.0, uv.y);
  col = mix(col, vec3(0.04, 0.05, 0.085), bottomGrad * 0.72);

  outColor = vec4(col, 1.0);
}
`;

function compileShader(gl: WebGL2RenderingContext, type: number, src: string) {
  const s = gl.createShader(type);
  if (!s) return null;
  gl.shaderSource(s, src);
  gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
    gl.deleteShader(s);
    return null;
  }
  return s;
}

function HoloFrontCanvas({
  active,
  tilt,
  depth,
  holo,
  sparkle,
}: {
  active: boolean;
  tilt: {x: number; y: number};
  depth: number;
  holo: number;
  sparkle: number;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const drawRef = useRef<FrameRequestCallback | null>(null);
  const stateRef = useRef({tilt, depth, holo, sparkle});
  stateRef.current = {tilt, depth, holo, sparkle};

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const gl = canvas.getContext('webgl2', {alpha: false, antialias: true, premultipliedAlpha: false});
    if (!gl) return;

    const vs = compileShader(gl, gl.VERTEX_SHADER, VERT_SRC);
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAG_SRC);
    if (!vs || !fs) return;

    const prog = gl.createProgram()!;
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;

    const vao = gl.createVertexArray();
    gl.bindVertexArray(vao);
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const aPos = gl.getAttribLocation(prog, 'a_pos');
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    const tex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([0, 0, 0, 0]));

    const img = new Image();
    img.src = faces.base.src;
    img.onload = () => {
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
    };

    const uSubject = gl.getUniformLocation(prog, 'u_subject');
    const uTilt = gl.getUniformLocation(prog, 'u_tilt');
    const uTime = gl.getUniformLocation(prog, 'u_time');
    const uDepth = gl.getUniformLocation(prog, 'u_depth');
    const uHolo = gl.getUniformLocation(prog, 'u_holo');
    const uSparkle = gl.getUniformLocation(prog, 'u_sparkle');
    const uAspect = gl.getUniformLocation(prog, 'u_aspect');

    let curX = 0;
    let curY = 0;
    const start = performance.now();

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(1, Math.round(canvas.clientWidth * dpr));
      const h = Math.max(1, Math.round(canvas.clientHeight * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      gl.viewport(0, 0, canvas.width, canvas.height);
    };

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    resize();

    drawRef.current = (now: number) => {
      const t = (now - start) * 0.001;
      const {tilt: target, depth: d, holo: h, sparkle: s} = stateRef.current;
      // Gentle idle breathing drift when pointer is resting
      const idleX = Math.sin(t * 1.1) * 0.14;
      const idleY = Math.cos(t * 0.85) * 0.1;
      const tx = target.x === 0 && target.y === 0 ? idleX : target.x;
      const ty = target.x === 0 && target.y === 0 ? idleY : target.y;
      curX += (tx - curX) * 0.14;
      curY += (ty - curY) * 0.14;

      gl.useProgram(prog);
      gl.bindVertexArray(vao);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.uniform1i(uSubject, 0);
      gl.uniform2f(uTilt, curX, curY);
      gl.uniform1f(uTime, t);
      gl.uniform1f(uDepth, d);
      gl.uniform1f(uHolo, h);
      gl.uniform1f(uSparkle, s);
      gl.uniform1f(uAspect, canvas.width / Math.max(1, canvas.height));
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    };

    return () => {
      drawRef.current = null;
      img.onload = null;
      ro.disconnect();
      gl.deleteTexture(tex);
      gl.deleteBuffer(buf);
      gl.deleteVertexArray(vao);
      gl.deleteProgram(prog);
    };
  }, []);

  // Keep the last portrait frame during the flip without rendering behind the QR code.
  useEffect(() => {
    const draw = drawRef.current;
    if (!active || !draw) return;
    const render = (now: number) => {
      draw(now);
      raf = requestAnimationFrame(render);
    };
    let raf = requestAnimationFrame(render);
    return () => cancelAnimationFrame(raf);
  }, [active]);

  return <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" aria-hidden />;
}

export function HoloCardModal({open, initialBack, onClose}: {open: boolean; initialBack: boolean; onClose: () => void}) {
  const titleId = useId();
  const [flipped, setFlipped] = useState(initialBack);
  const [tilt, setTilt] = useState({x: 0, y: 0, active: false});
  const [depth, setDepth] = useState(1.0);
  const [holo, setHolo] = useState(1.1);
  const [sparkle, setSparkle] = useState(1.0);
  const [copied, setCopied] = useState(false);
  const dragRef = useRef<{dragging: boolean; startX: number; startY: number; moved: boolean}>({
    dragging: false,
    startX: 0,
    startY: 0,
    moved: false,
  });

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - r.left) / r.width) * 2 - 1;
    const ny = ((e.clientY - r.top) / r.height) * 2 - 1;
    if (dragRef.current.dragging) {
      if (Math.hypot(e.clientX - dragRef.current.startX, e.clientY - dragRef.current.startY) > 6) {
        dragRef.current.moved = true;
      }
      setTilt({
        x: Math.max(-1.25, Math.min(1.25, nx * 1.25)),
        y: Math.max(-1.25, Math.min(1.25, ny * 1.25)),
        active: true,
      });
      return;
    }
    if (e.pointerType === 'mouse') {
      setTilt({
        x: Math.max(-1, Math.min(1, nx)),
        y: Math.max(-1, Math.min(1, ny)),
        active: true,
      });
    }
  };

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    dragRef.current = {dragging: true, startX: e.clientX, startY: e.clientY, moved: false};
  };

  const handlePointerUp = () => {
    dragRef.current.dragging = false;
  };

  const handlePointerLeave = () => {
    dragRef.current.dragging = false;
    setTilt({x: 0, y: 0, active: false});
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(person.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${person.email}`;
    }
  };

  const rotateX = flipped ? 0 : -tilt.y * 16;
  const rotateY = flipped ? 0 : tilt.x * 19;

  return (
    <NativeDialog
      open={open}
      onClose={onClose}
      labelledBy={titleId}
      className="contact-card w-[min(430px,calc(100vw-24px))]"
    >
      <div className="relative flex flex-col items-center">
        {/* Top bar */}
        <div className="mb-3 flex w-full items-center justify-between px-0.5">
          <span className="rounded-full border border-white/15 bg-black/65 px-3 py-1 font-mono text-[10.5px] font-semibold tracking-[0.04em] text-white/95 backdrop-blur-md">
            {flipped ? '背面 · 扫码加微信' : '正面 · 拖着转一转'}
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setFlipped((f) => !f)}
              className="pressable inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-full border border-white/20 bg-black/60 px-3 font-mono text-[11px] font-semibold text-white backdrop-blur-md hover:bg-black/80"
            >
              <FlipIcon className="size-3.5" />
              <span>{flipped ? '翻看正面' : '翻看微信码'}</span>
            </button>
            <button
              type="button"
              autoFocus
              onClick={event => event.currentTarget.closest('dialog')?.close()}
              aria-label="关闭名片弹窗"
              className="pressable flex size-8 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-black/60 text-white backdrop-blur-md hover:bg-black/85"
            >
              <CloseIcon className="size-3.5" />
            </button>
          </div>
        </div>

        {/* 3D Flippable WebGL2 Four-Layer Holographic Card */}
        <div
          className="holo-scene w-full max-w-[360px]"
          onPointerMove={flipped ? undefined : handlePointerMove}
          onPointerDown={flipped ? undefined : handlePointerDown}
          onPointerUp={handlePointerUp}
          onPointerLeave={handlePointerLeave}
        >
          <div
            data-tilting={tilt.active ? '1' : '0'}
            className="holo-card relative aspect-[3/4.2] w-full"
            style={{
              transform: `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
            }}
          >
            {/* FRONT FACE: Real WebGL2 4-Layer Parallax + Rainbow Foil + Voronoi Sparkles */}
            <div
              inert={flipped}
              onClick={() => {
                if (!dragRef.current.moved) setFlipped(true);
              }}
              className="holo-face absolute inset-0 flex cursor-grab flex-col justify-between overflow-hidden rounded-[26px] border border-sun/45 bg-[#0a0d16] p-5 text-white shadow-[0_28px_60px_-14px_rgba(0,0,0,0.75)] active:cursor-grabbing"
            >
              <HoloFrontCanvas active={open && !flipped} tilt={tilt} depth={depth} holo={holo} sparkle={sparkle} />

              {/* Surface Typography Layer (Layer 3) */}
              <div className="pointer-events-none relative z-20 flex items-center justify-between font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-white/80">
                <span>YINQIJUN.COM</span>
                <span className="rounded-full border border-sun/55 bg-black/45 px-2.5 py-0.5 text-sun backdrop-blur-xs">
                  7Y PM · 2026
                </span>
              </div>

              <div className="pointer-events-none relative z-20 mt-auto">
                <div className="flex items-baseline gap-2">
                  <span className="font-display text-[28px] leading-none font-black tracking-[-0.03em] text-white drop-shadow">
                    {person.fullName}
                  </span>
                  <span className="font-serif text-[22px] italic text-sun/95">{person.name}</span>
                </div>
                <p className="mt-1.5 text-[12.5px] font-medium text-white/80">
                  7 年产品经理 · 经营系统与 AI 应用
                </p>

                <div className="mt-3.5 flex items-center justify-between border-t border-white/15 pt-2.5 font-mono text-[10.5px] text-white/75">
                  <span>{person.location}</span>
                  <span className="font-semibold text-sun">点一下翻转扫码 ↻</span>
                </div>
              </div>
            </div>

            {/* BACK FACE: High-contrast WeChat QR + One-click Copy Email */}
            <div inert={!flipped} className="holo-face holo-back absolute inset-0 flex flex-col justify-between overflow-hidden rounded-[26px] border border-line-strong bg-page p-6 text-center text-ink shadow-[0_28px_60px_-14px_rgba(0,0,0,0.75)] max-[360px]:p-3">
              <div className="relative z-20">
                <h1 id={titleId} className="font-display text-[19px] font-black tracking-[-0.02em]">
                  扫码加我微信
                </h1>
                <p className="mt-1 text-[12.5px] text-mute">
                  {person.fullName} · {person.name}（远程岗位 / 项目合作 / 交流）
                </p>
              </div>

              <div className="relative z-20 mx-auto my-2 w-full max-w-[238px] overflow-hidden rounded-2xl border border-line bg-white p-2 shadow-sm">
                <img
                  src={person.wechatQr}
                  alt="尹启钧微信二维码"
                  className="aspect-square w-full rounded-xl object-contain"
                />
              </div>

              <div className="relative z-20 space-y-2">
                <button
                  type="button"
                  onClick={copyEmail}
                  className="pressable inline-flex h-10 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-disc px-4 text-[12.5px] font-semibold text-white hover:brightness-110"
                >
                  {copied ? <CheckIcon className="size-3.5" /> : <MailIcon className="size-3.5" />}
                  <span>{copied ? '已复制邮箱地址' : `复制邮箱 · ${person.email}`}</span>
                </button>
                <p className="font-mono text-[10.5px] text-mute">
                  河南 · 郑州 · 接受全职远程 · 也可直接邮件联系
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Front-face controls */}
        {flipped ? <div aria-hidden className="h-8" /> : (
          <details className="mt-3 w-full max-w-[360px] text-center text-sm text-white">
            <summary className="cursor-pointer">调整卡片光效</summary>
            <div className="mt-3.5 grid w-full max-w-[360px] grid-cols-3 gap-3 rounded-2xl border border-white/15 bg-black/65 px-4 py-3 text-white backdrop-blur-md">
              <label className="flex flex-col gap-1">
                <span className="flex justify-between font-mono text-[10px] text-white/75">
                  <span>立体感</span>
                  <span className="tabular-nums text-sun">{Math.round(depth * 100)}%</span>
                </span>
                <input
                  type="range"
                  min="0"
                  max="1.6"
                  step="0.05"
                  value={depth}
                  onChange={(e) => setDepth(parseFloat(e.target.value))}
                  className="h-1 cursor-pointer accent-[#f2b31b]"
                />
              </label>
              <label className="flex flex-col gap-1">
                <span className="flex justify-between font-mono text-[10px] text-white/75">
                  <span>流光</span>
                  <span className="tabular-nums text-sun">{Math.round(holo * 100)}%</span>
                </span>
                <input
                  type="range"
                  min="0"
                  max="1.8"
                  step="0.05"
                  value={holo}
                  onChange={(e) => setHolo(parseFloat(e.target.value))}
                  className="h-1 cursor-pointer accent-[#2f4bf0]"
                />
              </label>
              <label className="flex flex-col gap-1">
                <span className="flex justify-between font-mono text-[10px] text-white/75">
                  <span>微闪</span>
                  <span className="tabular-nums text-sun">{Math.round(sparkle * 100)}%</span>
                </span>
                <input
                  type="range"
                  min="0"
                  max="1.8"
                  step="0.05"
                  value={sparkle}
                  onChange={(e) => setSparkle(parseFloat(e.target.value))}
                  className="h-1 cursor-pointer accent-[#f2b31b]"
                />
              </label>
            </div>
          </details>
        )}
      </div>
    </NativeDialog>
  );
}
