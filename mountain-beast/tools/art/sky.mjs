/**
 * Paints the clouds of the misty style:  node tools/art/sky.mjs
 * Marches rays through a layer of cloud in headless Chrome and writes src/art/sky.webp:
 * three grey panoramas on top of each other (sunlight, skylight, cover), all round,
 * from the horizon at the bottom of each to straight up at the top.
 */
import { spawn } from 'node:child_process'
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

const W = +(process.env.W ?? 4096), H = W / 4
const SUN = [-0.24, 0.40, -0.89]
const out = process.env.OUT ?? fileURLToPath(new URL('../../src/art/sky.webp', import.meta.url))

const FRAGMENT = `#version 300 es
precision highp float; precision highp int;
uniform vec2 size; uniform vec3 sun; out vec4 frag;
uint h3(ivec3 p) { uvec3 q = uvec3(p) * uvec3(1597334673u, 3812015801u, 2798796415u); return (q.x ^ q.y ^ q.z) * 1597334673u; }
vec3 hash(ivec3 p) { uint n = h3(p); return vec3(n & 1023u, (n >> 10) & 1023u, (n >> 20) & 1023u) / 1023.; }
float gradient(vec3 p) {
  ivec3 i = ivec3(floor(p)); vec3 f = fract(p), u = f * f * f * (f * (f * 6. - 15.) + 10.);
  float v[8];
  for (int k = 0; k < 8; k++) { ivec3 o = ivec3(k & 1, (k >> 1) & 1, k >> 2); v[k] = dot(hash(i + o) * 2. - 1., f - vec3(o)); }
  return mix(mix(mix(v[0], v[1], u.x), mix(v[2], v[3], u.x), u.y), mix(mix(v[4], v[5], u.x), mix(v[6], v[7], u.x), u.y), u.z);
}
float worley(vec3 p) {
  ivec3 i = ivec3(floor(p)); vec3 f = fract(p); float d = 9.;
  for (int z = -1; z <= 1; z++) for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
    ivec3 o = ivec3(x, y, z); vec3 r = vec3(o) + hash(i + o) - f; d = min(d, dot(r, r));
  }
  return 1. - sqrt(d);
}
float fbm(vec3 p, int n) { float s = 0., a = .5; for (int i = 0; i < n; i++) { s += a * gradient(p); p = p * 2.03 + 17.; a *= .5; } return s; }
float remap(float v, float a, float b) { return clamp((v - a) / (b - a), 0., 1.); }

// metres; the layer curves down with the earth
const float R = 6.36e6, BASE = 1300., TOP = 4300.;
float density(vec3 p, bool fine) {
  float h = (length(p + vec3(0., R, 0.)) - R - BASE) / (TOP - BASE);
  if (h < 0. || h > 1.) return 0.;
  vec3 q = p / 1000.;
  // towers stand in long banks, with open lanes between
  float weather = fbm(vec3(q.x * .060 + 3.1, 1.7, q.z * .085 - 2.), 3) * 1.7 + .5;
  float cover = remap(weather, .22, .74);
  float tall = mix(.28, 1., remap(fbm(vec3(q.x * .16, 9., q.z * .16), 2) + .5, .35, .75));
  float shape = remap(h, 0., .07) * remap(h, tall, tall * .35);
  float base = remap(fbm(q * vec3(.42, .55, .42), 4) * 1.1 + .5, 0., 1.) * .55 + (worley(q * .62) * .60 + worley(q * 1.27 + 5.) * .28 + worley(q * 2.6 + 9.) * .12) * .62;
  float d = remap(base * shape, 1. - cover * .86, 1.);
  if (d <= 0. || !fine) return d;
  float curl = worley(q * 5.1 + fbm(q * 3., 2) * .8) * .6 + worley(q * 10.7) * .28 + worley(q * 21.) * .12;
  return remap(d, (1. - curl) * .34 * (1. - .5 * h), 1.);
}
vec2 shell(vec3 d, float r) { float b = d.y * R, k = sqrt(max(b * b + (R + r) * (R + r) - R * R, 0.)); return vec2(-b - k, -b + k); }

void main() {
  vec2 at = gl_FragCoord.xy / size;
  // more rows near the horizon, where the clouds crowd together
  float a = (at.x * 2. - 1.) * 3.14159265, e = pow(at.y, 1.6) * 1.5708 + .004;
  vec3 d = vec3(sin(a) * cos(e), sin(e), cos(a) * cos(e));
  float from = shell(d, BASE).y, to = min(shell(d, TOP).y, from + 34000.);
  float c = dot(d, sun);
  float ahead = max(c, 0.);
  const int STEPS = 150;
  float dt = (to - from) / float(STEPS), t = from + dt * fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715))));
  float through = 1., light = 0., skylight = 0., seen = 0., cover = 0.;
  for (int i = 0; i < STEPS && through > .01; i++, t += dt) {
    vec3 p = d * t;
    float n = density(p, true);
    if (n <= 0.) continue;
    float h = (length(p + vec3(0., R, 0.)) - R - BASE) / (TOP - BASE);
    float deep = 0., s = 90.;
    vec3 q = p;
    for (int k = 0; k < 6; k++) { q += sun * s; deep += density(q, k < 3) * s; s *= 1.75; }
    float sigma = n * .0062, step1 = exp(-sigma * dt), gain = through * (1. - step1);
    // light that has bounced about inside reaches further than light that came straight
    float direct = exp(-deep * .0062) * .72 + exp(-deep * .0016) * .28 + .10 * exp(-deep * .0004);
    float powder = 1. - .55 * exp(-n * 9.);
    // far banks sink into the haze
    float haze = exp(-t / 21000.);
    // thin edges in front of the sun burn white
    light += gain * powder * haze * (direct * (.62 + .30 * pow(ahead, 3.)) + exp(-deep * .0030) * .60 * pow(ahead, 20.));
    skylight += gain * (.30 + .70 * h) * (1. - .45 * n) * haze;
    cover += gain * haze;
    through *= step1;
  }
  // a high veil, combed by the wind
  float up = shell(d, 9000.).y;
  vec3 v = d * up / 1000.;
  vec2 bent = vec2(fbm(v * .035, 3), fbm(v * .035 + 40., 3)) * 9.;
  float veil = fbm(vec3((v.x + bent.x) * .030, 3., (v.z + bent.y) * .16), 5) * 1.25 + .42 + .5 * fbm(vec3(v.x * .02, 8., v.z * .03), 2);
  veil = remap(veil, .30, 1.05) * .62 * exp(-up / 60000.) * smoothstep(.02, .20, d.y) * through;
  light += veil * (.62 + .34 * pow(ahead, 6.)); skylight += veil * .75; cover += veil;
  frag = vec4(light, skylight, cover, 1.);
}`

const page = async (W, H, FRAGMENT, SUN) => {
  const canvas = new OffscreenCanvas(W, H), gl = canvas.getContext('webgl2', { preserveDrawingBuffer: true })
  const program = gl.createProgram()
  for (const [type, source] of [[gl.VERTEX_SHADER, '#version 300 es\nvoid main(){ gl_Position = vec4(vec2(gl_VertexID & 1, gl_VertexID >> 1) * 4. - 1., 0., 1.); }'], [gl.FRAGMENT_SHADER, FRAGMENT]]) {
    const s = gl.createShader(type)
    gl.shaderSource(s, source); gl.compileShader(s)
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s))
    gl.attachShader(program, s)
  }
  gl.linkProgram(program); gl.useProgram(program)
  gl.uniform2f(gl.getUniformLocation(program, 'size'), W, H)
  const l = Math.hypot(...SUN)
  gl.uniform3f(gl.getUniformLocation(program, 'sun'), ...SUN.map((v) => v / l))
  gl.viewport(0, 0, W, H); gl.enable(gl.SCISSOR_TEST)
  // small pieces, so the screen never waits long for the graphics card
  const S = 128, one = new Uint8Array(4)
  for (let y = 0; y < H; y += S) for (let x = 0; x < W; x += S) { gl.scissor(x, y, S, S); gl.drawArrays(gl.TRIANGLES, 0, 3); gl.readPixels(x, y, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, one) }
  const pixels = new Uint8Array(W * H * 4)
  gl.readPixels(0, 0, W, H, gl.RGBA, gl.UNSIGNED_BYTE, pixels)
  const sheet = new OffscreenCanvas(W, H * 3), c = sheet.getContext('2d'), image = c.createImageData(W, H * 3)
  for (let k = 0; k < 3; k++) for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const v = pixels[((H - 1 - y) * W + x) * 4 + k], o = ((k * H + y) * W + x) * 4
    image.data[o] = image.data[o + 1] = image.data[o + 2] = v
    image.data[o + 3] = 255
  }
  c.putImageData(image, 0, 0)
  const bytes = new Uint8Array(await (await sheet.convertToBlob({ type: 'image/webp', quality: 0.86 })).arrayBuffer())
  let text = ''
  for (let i = 0; i < bytes.length; i += 32768) text += String.fromCharCode(...bytes.subarray(i, i + 32768))
  return btoa(text)
}

const pause = (ms) => new Promise((r) => setTimeout(r, ms))
const port = 9300 + Math.floor(Math.random() * 600), profile = mkdtempSync(join(tmpdir(), 'mb-sky-'))
const chrome = spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', ['--headless=new', `--remote-debugging-port=${port}`, `--user-data-dir=${profile}`, '--no-first-run', 'about:blank'], { stdio: 'ignore' })
try {
  let target
  for (let i = 0; i < 50 && !target; i++) {
    await pause(200)
    target = await fetch(`http://127.0.0.1:${port}/json`).then((r) => r.json()).then((a) => a.find((t) => t.type === 'page'), () => undefined)
  }
  const socket = new WebSocket(target.webSocketDebuggerUrl)
  await new Promise((r) => (socket.onopen = r))
  const started = Date.now()
  const reply = await new Promise((done) => {
    socket.onmessage = ({ data }) => done(JSON.parse(data))
    socket.send(JSON.stringify({ id: 1, method: 'Runtime.evaluate', params: { expression: `(${page})(${W}, ${H}, ${JSON.stringify(FRAGMENT)}, ${JSON.stringify(SUN)})`, awaitPromise: true, returnByValue: true } }))
  })
  if (reply.result.exceptionDetails) throw new Error(reply.result.exceptionDetails.exception.description)
  const bytes = Buffer.from(reply.result.result.value, 'base64')
  writeFileSync(out, bytes)
  console.log(`${out}: ${(bytes.length / 1024).toFixed(0)} KB in ${((Date.now() - started) / 1000).toFixed(1)} s`)
  socket.close()
} finally {
  chrome.kill()
  await pause(400)
  rmSync(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 })
}
