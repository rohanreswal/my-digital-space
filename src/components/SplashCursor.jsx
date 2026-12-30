import React, { useEffect, useRef } from 'react';

/**
 * Real-time WebGL fluid simulation that follows the pointer across the Hero.
 * Stable-fluids solver, based on Pavel Dobryakov's MIT-licensed WebGL-Fluid-Simulation.
 *
 * It only renders while there is something to see: the loop sleeps when the pointer
 * rests, when the Hero is offscreen and when the tab is hidden.
 */
const CONFIG = {
  simResolution: 128,
  dyeResolution: 1024,
  densityDissipation: 3.5,
  velocityDissipation: 2,
  pressure: 0.1,
  pressureIterations: 20,
  curl: 3,
  splatRadius: 0.2,
  splatForce: 6000,
  idleAfter: 3500, // ms without input before the loop sleeps (dye has fully faded by then)
};

const VERT = `
precision highp float;
attribute vec2 aPosition;
varying vec2 vUv, vL, vR, vT, vB;
uniform vec2 texelSize;
void main () {
  vUv = aPosition * 0.5 + 0.5;
  vL = vUv - vec2(texelSize.x, 0.0);
  vR = vUv + vec2(texelSize.x, 0.0);
  vT = vUv + vec2(0.0, texelSize.y);
  vB = vUv - vec2(0.0, texelSize.y);
  gl_Position = vec4(aPosition, 0.0, 1.0);
}`;

const HEAD = `
precision highp float;
precision highp sampler2D;
varying vec2 vUv, vL, vR, vT, vB;
`;

const FRAG = {
  splat: `
uniform sampler2D uTarget; uniform float aspectRatio; uniform vec3 color; uniform vec2 point; uniform float radius;
void main () {
  vec2 p = vUv - point; p.x *= aspectRatio;
  gl_FragColor = vec4(texture2D(uTarget, vUv).xyz + exp(-dot(p, p) / radius) * color, 1.0);
}`,
  advection: `
uniform sampler2D uVelocity, uSource; uniform vec2 texelSize; uniform float dt, dissipation;
void main () {
  vec2 coord = vUv - dt * texture2D(uVelocity, vUv).xy * texelSize;
  gl_FragColor = texture2D(uSource, coord) / (1.0 + dissipation * dt);
}`,
  divergence: `
uniform sampler2D uVelocity;
void main () {
  float L = texture2D(uVelocity, vL).x, R = texture2D(uVelocity, vR).x;
  float T = texture2D(uVelocity, vT).y, B = texture2D(uVelocity, vB).y;
  vec2 C = texture2D(uVelocity, vUv).xy;
  if (vL.x < 0.0) L = -C.x; if (vR.x > 1.0) R = -C.x;
  if (vT.y > 1.0) T = -C.y; if (vB.y < 0.0) B = -C.y;
  gl_FragColor = vec4(0.5 * (R - L + T - B), 0.0, 0.0, 1.0);
}`,
  curl: `
uniform sampler2D uVelocity;
void main () {
  float L = texture2D(uVelocity, vL).y, R = texture2D(uVelocity, vR).y;
  float T = texture2D(uVelocity, vT).x, B = texture2D(uVelocity, vB).x;
  gl_FragColor = vec4(0.5 * (R - L - T + B), 0.0, 0.0, 1.0);
}`,
  vorticity: `
uniform sampler2D uVelocity, uCurl; uniform float curl, dt;
void main () {
  float L = texture2D(uCurl, vL).x, R = texture2D(uCurl, vR).x;
  float T = texture2D(uCurl, vT).x, B = texture2D(uCurl, vB).x, C = texture2D(uCurl, vUv).x;
  vec2 force = 0.5 * vec2(abs(T) - abs(B), abs(R) - abs(L));
  force = force / (length(force) + 0.0001) * curl * C;
  force.y *= -1.0;
  vec2 v = texture2D(uVelocity, vUv).xy + force * dt;
  gl_FragColor = vec4(clamp(v, -1000.0, 1000.0), 0.0, 1.0);
}`,
  pressure: `
uniform sampler2D uPressure, uDivergence;
void main () {
  float p = texture2D(uPressure, vL).x + texture2D(uPressure, vR).x
          + texture2D(uPressure, vB).x + texture2D(uPressure, vT).x;
  gl_FragColor = vec4((p - texture2D(uDivergence, vUv).x) * 0.25, 0.0, 0.0, 1.0);
}`,
  gradient: `
uniform sampler2D uPressure, uVelocity;
void main () {
  vec2 g = vec2(texture2D(uPressure, vR).x - texture2D(uPressure, vL).x,
                texture2D(uPressure, vT).x - texture2D(uPressure, vB).x);
  gl_FragColor = vec4(texture2D(uVelocity, vUv).xy - g, 0.0, 1.0);
}`,
  scale: `
uniform sampler2D uTexture; uniform float value;
void main () { gl_FragColor = value * texture2D(uTexture, vUv); }`,
  display: `
uniform sampler2D uTexture;
void main () {
  vec3 c = texture2D(uTexture, vUv).rgb;
  float dx = length(texture2D(uTexture, vR).rgb) - length(texture2D(uTexture, vL).rgb);
  float dy = length(texture2D(uTexture, vT).rgb) - length(texture2D(uTexture, vB).rgb);
  vec3 n = normalize(vec3(dx, dy, 0.0028));
  c *= clamp(n.z + 0.7, 0.7, 1.0);
  gl_FragColor = vec4(c, max(c.r, max(c.g, c.b)));
}`,
};

function randomColor() {
  // Fully saturated random hue, dimmed for additive blending
  const h = Math.random() * 6;
  const x = 1 - Math.abs((h % 2) - 1);
  const rgb = [
    [1, x, 0],
    [x, 1, 0],
    [0, 1, x],
    [0, x, 1],
    [x, 0, 1],
    [1, 0, x],
  ][Math.floor(h) % 6];
  return rgb.map((c) => c * 0.15);
}

function createFluid(canvas) {
  const gl = canvas.getContext('webgl2', {
    alpha: true,
    depth: false,
    stencil: false,
    antialias: false,
    powerPreference: 'high-performance',
  });
  if (!gl || !gl.getExtension('EXT_color_buffer_float')) return null;
  const linear = !!gl.getExtension('OES_texture_float_linear');

  const compile = (type, src) => {
    const s = gl.createShader(type);
    gl.shaderSource(s, src);
    gl.compileShader(s);
    return s;
  };
  const vert = compile(gl.VERTEX_SHADER, VERT);
  const programs = {};
  for (const [name, src] of Object.entries(FRAG)) {
    const program = gl.createProgram();
    gl.attachShader(program, vert);
    gl.attachShader(program, compile(gl.FRAGMENT_SHADER, HEAD + src));
    gl.bindAttribLocation(program, 0, 'aPosition');
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
    const u = {};
    const count = gl.getProgramParameter(program, gl.ACTIVE_UNIFORMS);
    for (let i = 0; i < count; i++) {
      const uniform = gl.getActiveUniform(program, i).name;
      u[uniform] = gl.getUniformLocation(program, uniform);
    }
    programs[name] = { program, u };
  }

  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

  const createFBO = (w, h, internal, format) => {
    const tex = gl.createTexture();
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texImage2D(gl.TEXTURE_2D, 0, internal, w, h, 0, format, gl.HALF_FLOAT, null);
    const fbo = gl.createFramebuffer();
    gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
    gl.viewport(0, 0, w, h);
    gl.clear(gl.COLOR_BUFFER_BIT);
    return { tex, fbo, w, h };
  };
  const createDouble = (...args) => ({
    read: createFBO(...args),
    write: createFBO(...args),
    swap() {
      [this.read, this.write] = [this.write, this.read];
    },
  });
  const free = (f) => {
    gl.deleteTexture(f.tex);
    gl.deleteFramebuffer(f.fbo);
  };

  let dye;
  let velocity;
  let divergence;
  let curl;
  let pressure;

  const release = () => {
    if (!dye) return;
    [dye, velocity, pressure].forEach((d) => {
      free(d.read);
      free(d.write);
    });
    [divergence, curl].forEach(free);
  };

  const resolution = (base) => {
    const aspect = canvas.width / canvas.height;
    return aspect > 1
      ? [Math.round(base * aspect), base]
      : [base, Math.round(base / aspect)];
  };

  const resize = () => {
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    if (!w || !h || (dye && canvas.width === w && canvas.height === h)) return;
    canvas.width = w;
    canvas.height = h;
    release();
    const [sw, sh] = resolution(CONFIG.simResolution);
    const [dw, dh] = resolution(Math.min(linear ? CONFIG.dyeResolution : 256, h));
    dye = createDouble(dw, dh, gl.RGBA16F, gl.RGBA);
    velocity = createDouble(sw, sh, gl.RG16F, gl.RG);
    pressure = createDouble(sw, sh, gl.R16F, gl.RED);
    divergence = createFBO(sw, sh, gl.R16F, gl.RED);
    curl = createFBO(sw, sh, gl.R16F, gl.RED);
  };

  let u;
  const use = (name, texel) => {
    const p = programs[name];
    gl.useProgram(p.program);
    u = p.u;
    if (u.texelSize) gl.uniform2f(u.texelSize, 1 / texel.w, 1 / texel.h);
  };
  const bind = (loc, target, unit) => {
    gl.activeTexture(gl.TEXTURE0 + unit);
    gl.bindTexture(gl.TEXTURE_2D, target.tex);
    gl.uniform1i(loc, unit);
  };
  const blit = (target) => {
    gl.bindFramebuffer(gl.FRAMEBUFFER, target ? target.fbo : null);
    gl.viewport(0, 0, target ? target.w : canvas.width, target ? target.h : canvas.height);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };

  const splat = (x, y, dx, dy, color) => {
    const aspect = canvas.width / canvas.height;
    const radius = (CONFIG.splatRadius / 100) * Math.max(aspect, 1);
    use('splat', velocity.read);
    gl.uniform1f(u.aspectRatio, aspect);
    gl.uniform2f(u.point, x, y);
    gl.uniform1f(u.radius, radius);
    bind(u.uTarget, velocity.read, 0);
    gl.uniform3f(u.color, dx, dy, 0);
    blit(velocity.write);
    velocity.swap();
    bind(u.uTarget, dye.read, 0);
    gl.uniform3f(u.color, ...color);
    blit(dye.write);
    dye.swap();
  };

  const step = (dt) => {
    use('curl', velocity.read);
    bind(u.uVelocity, velocity.read, 0);
    blit(curl);

    use('vorticity', velocity.read);
    bind(u.uVelocity, velocity.read, 0);
    bind(u.uCurl, curl, 1);
    gl.uniform1f(u.curl, CONFIG.curl);
    gl.uniform1f(u.dt, dt);
    blit(velocity.write);
    velocity.swap();

    use('divergence', velocity.read);
    bind(u.uVelocity, velocity.read, 0);
    blit(divergence);

    use('scale', velocity.read);
    bind(u.uTexture, pressure.read, 0);
    gl.uniform1f(u.value, CONFIG.pressure);
    blit(pressure.write);
    pressure.swap();

    use('pressure', velocity.read);
    bind(u.uDivergence, divergence, 0);
    for (let i = 0; i < CONFIG.pressureIterations; i++) {
      bind(u.uPressure, pressure.read, 1);
      blit(pressure.write);
      pressure.swap();
    }

    use('gradient', velocity.read);
    bind(u.uPressure, pressure.read, 0);
    bind(u.uVelocity, velocity.read, 1);
    blit(velocity.write);
    velocity.swap();

    use('advection', velocity.read);
    gl.uniform1f(u.dt, dt);
    bind(u.uVelocity, velocity.read, 0);
    bind(u.uSource, velocity.read, 0);
    gl.uniform1f(u.dissipation, CONFIG.velocityDissipation);
    blit(velocity.write);
    velocity.swap();
    bind(u.uVelocity, velocity.read, 0);
    bind(u.uSource, dye.read, 1);
    gl.uniform1f(u.dissipation, CONFIG.densityDissipation);
    blit(dye.write);
    dye.swap();
  };

  const draw = () => {
    use('display', { w: canvas.width, h: canvas.height });
    bind(u.uTexture, dye.read, 0);
    blit(null);
  };

  resize();
  return { gl, resize, splat, step, draw, release };
}

export default function SplashCursor() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (
      !canvas ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      !window.matchMedia('(hover: hover) and (pointer: fine)').matches
    ) {
      return undefined;
    }

    const fluid = createFluid(canvas);
    if (!fluid) return undefined;

    let raf = 0;
    let visible = true;
    let lost = false;
    let lastFrame = 0;
    let lastInput = 0;
    let lastColor = 0;
    let color = randomColor();
    let prev = null; // last pointer position already injected
    let next = null; // latest pointer position

    const frame = (now) => {
      raf = 0;
      if (!visible || lost || document.hidden) return;
      const dt = Math.min((now - lastFrame) / 1000, 1 / 60);
      lastFrame = now;

      if (next && prev && (next.x !== prev.x || next.y !== prev.y)) {
        if (now - lastColor > 100) {
          color = randomColor();
          lastColor = now;
        }
        const aspect = canvas.width / canvas.height;
        const dx = (next.x - prev.x) * (aspect < 1 ? aspect : 1);
        const dy = (next.y - prev.y) / (aspect > 1 ? aspect : 1);
        fluid.splat(next.x, next.y, dx * CONFIG.splatForce, dy * CONFIG.splatForce, color);
      }
      prev = next;

      fluid.step(dt);
      fluid.draw();
      if (now - lastInput < CONFIG.idleAfter) raf = requestAnimationFrame(frame);
    };

    const wake = () => {
      lastInput = performance.now();
      if (!raf && visible && !lost) {
        lastFrame = lastInput;
        raf = requestAnimationFrame(frame);
      }
    };

    const onMove = (e) => {
      if (!visible) return;
      const rect = canvas.getBoundingClientRect();
      if (e.clientY > rect.bottom || e.clientY < rect.top) {
        next = prev = null;
        return;
      }
      next = {
        x: (e.clientX - rect.left) / rect.width,
        y: 1 - (e.clientY - rect.top) / rect.height,
      };
      if (!prev) prev = next;
      wake();
    };

    const onLost = (e) => {
      e.preventDefault();
      lost = true;
    };

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (!visible) next = prev = null;
    });
    io.observe(canvas);
    const ro = new ResizeObserver(() => !lost && fluid.resize());
    ro.observe(canvas);
    window.addEventListener('pointermove', onMove, { passive: true });
    canvas.addEventListener('webglcontextlost', onLost);

    // Opening gesture: two ribbons of colour sweep in behind the headline
    const intro = setTimeout(() => {
      if (!visible || lost) return;
      for (let i = 0; i < 7; i++) {
        const t = i / 6;
        fluid.splat(0.05 + t * 0.55, 0.3 + Math.sin(t * 3) * 0.25, 900, 500 - t * 900, randomColor());
      }
      wake();
    }, 500);

    return () => {
      clearTimeout(intro);
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      window.removeEventListener('pointermove', onMove);
      canvas.removeEventListener('webglcontextlost', onLost);
      if (!lost) fluid.release();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 w-full h-full pointer-events-none"
    />
  );
}
