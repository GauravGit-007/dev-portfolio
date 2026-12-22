/**
 * A real-time black hole, drawn with WebGL. For every pixel, a ray of light is
 * followed through curved space, so the disk behind the hole shows above and below it.
 * After the dive comes the tunnel, lit by the colour of the design on the other side.
 */
export const FALL = 2.7; // seconds from click to arrival

const vertex = 'attribute vec2 p; void main() { gl_Position = vec4(p, 0., 1.); }';

const fragment = `
precision highp float;
uniform vec2 size;
uniform float time;
uniform vec3 far;
uniform vec3 hue;

float hash(vec3 p) { p = fract(p * vec3(.1031, .1030, .0973)); p += dot(p, p.yxz + 33.33); return fract((p.x + p.y) * p.z); }
float noise(vec3 p) {
  vec3 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
  return mix(mix(mix(hash(i), hash(i + vec3(1,0,0)), f.x), mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), f.x), f.y),
             mix(mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), f.x), mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), f.x), f.y), f.z);
}
float cloud(vec3 p) { return noise(p) * .55 + noise(p * 2.1 + 7.) * .3 + noise(p * 4.3 + 3.) * .15; }

vec3 sky(vec3 d) {
  vec3 c = vec3(0.);
  for (int k = 0; k < 2; k++) {
    vec3 q = d * (k == 0 ? 38. : 80.), id = floor(q);
    float h = hash(id);
    vec3 at = fract(q) - .5 - (vec3(hash(id + 5.), hash(id + 9.), hash(id + 13.)) - .5) * .5;
    c += step(.93, h) * smoothstep(.13, 0., length(at)) * mix(vec3(1., .75, .5), vec3(.7, .85, 1.), hash(id + 2.)) * (h - .9) * 14.;
  }
  float n = cloud(d * 2.6 + 4.);
  return c + vec3(.10, .13, .26) * smoothstep(.45, .85, n) + vec3(.22, .09, .04) * smoothstep(.55, .9, cloud(d * 3.4 + 11.));
}

/* The disk of hot gas: rgb is light, a is how much it hides */
vec4 gas(vec3 p, vec3 dir) {
  float r = length(p.xz);
  if (r < 2.2 || r > 10.) return vec4(0.);
  float a = atan(p.z, p.x) - (time + 6.) * 5. / pow(r, 1.5);
  float n = cloud(vec3(cos(a) * 1.8, sin(a) * 1.8, r * 2.6));
  float fine = noise(vec3(cos(a) * 5., sin(a) * 5., r * 11.));
  float body = smoothstep(2.2, 3., r) * smoothstep(10., 4.5, r) * (.12 + 1.5 * n * n + .5 * fine * n);
  vec3 c = mix(vec3(1., .9, .74), vec3(1., .5, .16), smoothstep(2.4, 5., r));
  c = mix(c, vec3(.75, .14, .04), smoothstep(4.5, 9.5, r));
  // Gas coming towards you looks brighter, gas going away looks dimmer
  vec3 v = normalize(vec3(-p.z, 0., p.x)) * sqrt(.5 / (r - 1.));
  float shift = sqrt(1. - 1. / r) / (1. + dot(v, dir));
  return vec4(c * body * pow(shift, 3.) * 5.5 * pow(2.8 / r, 1.3), clamp(body * 1.1, 0., .95));
}

vec3 hole(vec2 uv) {
  float s = clamp(time / 1.68, 0., 1.);
  float dist = 1.12 + 23. * (1. - pow(s, 1.9));
  float turn = -.5 + s * 1.5, lift = .13 + .2 * sin(s * 3.1);
  vec3 eye = dist * vec3(cos(lift) * sin(turn), sin(lift), cos(lift) * cos(turn));
  vec3 z = -normalize(eye), x = normalize(cross(z, vec3(0., 1., 0.))), y = cross(x, z);
  float roll = -.22 - s * s * .9;
  uv = mat2(cos(roll), -sin(roll), sin(roll), cos(roll)) * uv;
  vec3 dir = normalize(uv.x * x + uv.y * y + mix(1.35, .75, s * s) * z);

  vec3 p = eye, v = dir, light = vec3(0.);
  vec3 spin = cross(p, v);
  float h2 = dot(spin, spin), clear = 1.;
  bool lost = false;
  for (int i = 0; i < 110; i++) {
    float r = length(p);
    if (r < 1.) { lost = true; break; }
    if (r > 28. && dot(p, v) > 0.) break;
    float dt = clamp(r * .1, .03, 1.6);
    v -= 1.5 * h2 * p / pow(r, 5.) * dt;
    vec3 q = p + v * dt;
    if (p.y * q.y < 0.) {
      vec4 g = gas(mix(p, q, p.y / (p.y - q.y)), normalize(v));
      light += g.rgb * clear;
      clear *= 1. - g.a;
    }
    light += vec3(1., .5, .2) * clear * .012 * dt / (r * r);
    p = q;
  }
  if (!lost) light += sky(normalize(v)) * clear;
  return light;
}

vec3 tunnel(vec2 uv) {
  float t = max(time - 1.45, 0.);
  uv += .2 * vec2(sin(t * 2.6), cos(t * 2.1) - 1.) * smoothstep(1.1, .0, length(uv));
  float r = length(uv) + .001;
  float depth = .55 / r + t * t * 7. + t * 4.;
  float a = atan(uv.y, uv.x) + .35 * sin(depth * .3) + t * .6;
  vec3 tint = mix(vec3(1., .3, .05), pow(hue, vec3(2.4)) * 1.15, smoothstep(.1, .7, t));
  vec3 light = vec3(0.);
  // Stars stretched into lines by speed, in three depths
  for (int k = 0; k < 3; k++) {
    float n = k == 0 ? 46. : k == 1 ? 110. : 210.;
    float turn = a / 6.28318 * n, id = mod(floor(turn), n);
    float h = hash(vec3(id, n, 1.)), g = hash(vec3(id, n, 2.));
    float along = fract(depth * (.10 + .16 * g) + h * 17.);
    float dash = smoothstep(0., .06, along) * smoothstep(.55, .06, along);
    float line = smoothstep(.42, 0., abs(fract(turn) - .5));
    light += mix(tint, vec3(1.), g * g) * line * line * dash * step(.52, h) * (k == 0 ? .8 : 2.4);
  }
  // Glowing walls, wrapped around you
  vec3 wall = vec3(cos(a) * 1.7, sin(a) * 1.7, depth * .55);
  float mist = cloud(wall), ribs = noise(vec3(wall.xy * .7, depth * 1.3));
  light += tint * (pow(mist, 6.) * 7. + pow(ribs, 7.) * 1.1);
  light *= smoothstep(.02, .7, r) * 1.15;
  return light + mix(tint, vec3(1.), .4) * (.02 + t * t * .1) / (r * r * 3. + .02);
}

void main() {
  vec2 uv = (gl_FragCoord.xy * 2. - size) / min(size.x, size.y) * .8;
  float into = smoothstep(1.5, 1.72, time);
  vec3 c = vec3(0.);
  if (into < 1.) c += hole(uv) * (1. - into);
  if (into > 0.) c += tunnel(uv) * into;
  c = pow(1. - exp(-c * 1.25), vec3(.7));
  // The far side: a light ahead that grows until it is everything
  float open = smoothstep(1.95, 2.7, time);
  float t = max(time - 1.45, 0.);
  float ahead = length(uv + .2 * vec2(sin(t * 2.6), cos(t * 2.1) - 1.));
  c = mix(c, mix(vec3(1.), far, .75), smoothstep(0., .25, open) * exp(-ahead * mix(9., .4, open)));
  c = mix(c, far, smoothstep(2.4, 2.7, time));
  gl_FragColor = vec4(c + (hash(vec3(gl_FragCoord.xy, time)) - .5) / 128., 1.);
}`;

export type BlackHole = { canvas: HTMLCanvasElement; draw: (seconds: number, far: string, hue: string) => boolean };

let made: BlackHole | null | undefined;

/** Builds it once, ahead of time, so the first frame is ready when someone jumps. Null without WebGL. */
export function blackHole(): BlackHole | null {
  if (made !== undefined) return made;
  const canvas = document.createElement('canvas');
  canvas.className = 'space';
  const gl = canvas.getContext('webgl', { alpha: false, antialias: false, powerPreference: 'high-performance' });
  if (!gl) return (made = null);

  const program = gl.createProgram()!;
  for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]] as const) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program); // finishes in the background where the browser can
  const background = gl.getExtension('KHR_parallel_shader_compile');

  let ready = false, broken = false;
  let place: Record<string, WebGLUniformLocation | null> = {};
  const start = () => {
    if (ready || broken) return;
    if (background && !gl.getProgramParameter(program, background.COMPLETION_STATUS_KHR)) return;
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) { broken = true; console.warn('Black hole:', gl.getProgramInfoLog(program)); return; }
    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(gl.getAttribLocation(program, 'p'), 2, gl.FLOAT, false, 0, 0);
    place = { size: gl.getUniformLocation(program, 'size'), time: gl.getUniformLocation(program, 'time'), far: gl.getUniformLocation(program, 'far'), hue: gl.getUniformLocation(program, 'hue') };
    ready = true;
  };

  // Sharpness adapts to the machine: fewer pixels when frames come late
  let pixels = 700_000, before = 0, late = 0;
  const draw = (seconds: number, far: string, hue: string) => {
    start();
    if (!ready || gl.isContextLost()) return false;
    const now = performance.now(), gap = now - before;
    before = now;
    if (seconds > 0.1 && gap < 500) {
      late = gap > 25 ? late + 1 : Math.max(0, late - 1);
      if (late > 2) { pixels = Math.max(60_000, pixels * 0.55); late = 0; }
    }
    const scale = Math.min(devicePixelRatio, Math.sqrt(pixels / (innerWidth * innerHeight)));
    const w = Math.round(innerWidth * scale), h = Math.round(innerHeight * scale);
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; gl.viewport(0, 0, w, h); }
    gl.uniform2f(place.size, w, h);
    gl.uniform1f(place.time, seconds);
    for (const [spot, hex] of [[place.far, far], [place.hue, hue]] as const) {
      const n = parseInt(hex.slice(1), 16);
      gl.uniform3f(spot, (n >> 16) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255);
    }
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    return true;
  };
  // The very first frame is slow, so draw it now, unseen
  const warm = () => { if (!broken && !draw(0, '#ffffff', '#ffffff')) setTimeout(warm, 60); };
  setTimeout(warm, 60);
  return (made = { canvas, draw });
}
