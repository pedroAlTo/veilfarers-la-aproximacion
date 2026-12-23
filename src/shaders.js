// Three passes: light the scene, spread the glow, and enlarge it sharply to the screen.
export const VERT = `#version 300 es
in vec2 p; out vec2 uv; void main(){ uv = p * .5 + .5; gl_Position = vec4(p, 0., 1.); }`;
export const MAX_LIGHTS = 36;
export const LIGHT = `#version 300 es
precision highp float; in vec2 uv; out vec4 o;
uniform sampler2D A, N, E, layer, haze; uniform vec2 res, cam; uniform float t, count; uniform vec3 fog, neb1, neb2, neb3, amb, keyc; uniform vec4 L[${MAX_LIGHTS}]; uniform vec3 C[${MAX_LIGHTS}]; uniform vec4 planet; uniform vec3 pa, pb, pc; uniform float ringed, zoom; uniform vec2 layerSize, deepSize; uniform sampler2D deep; uniform vec4 deepTint;
float hash(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
vec3 sky(vec2 q){
  vec2 a = (q + cam * .05) / 900., b = (q + cam * .09) / 620.; float d1 = texture(haze, a + t * .0006).r, d2 = texture(haze, b - t * .0009 + .37).g, d3 = texture(haze, a * 2.3 + d1 * .16).r;
  float cloud = smoothstep(.40, .74, d1 * .62 + d3 * .4), gas = smoothstep(.46, .78, d2 * .72 + d3 * .3);
  vec3 c = mix(neb1, neb2, cloud) + neb3 * gas * (.35 + cloud * .9); c *= .62 + .55 * smoothstep(0., 1., 1. - q.y / res.y / zoom);
  for (int k = 0; k < 2; k++) { float z = k == 0 ? 17. : 41.; vec2 s = q + cam * (k == 0 ? .03 : .08), g = floor(s / z); float h = hash(g + float(k) * 7.); vec2 m = (g + .2 + .6 * vec2(hash(g + 3.1), hash(g + 9.7))) * z; float r = length(floor(s) - floor(m)); float tw = .65 + .35 * sin(t * (1. + h * 3.) + h * 40.); if (h > .45) c += vec3(.8, .88, 1.) * tw * (r < .6 ? .9 * h : 0.); if (k == 1 && h > .84) c += mix(vec3(.6, .8, 1.), vec3(1., .8, .6), hash(g)) * tw * (exp(-r * .8) * .9 + .55 * exp(-r * .22) * step(min(abs(floor(s.x) - floor(m.x)), abs(floor(s.y) - floor(m.y))), .1)); }
  vec2 w = (q - planet.xy) / planet.z; float r = length(w); vec3 sun = normalize(vec3(-.62, -.55, .5));
  if (r < 1.) { vec3 n = vec3(w, sqrt(1. - r * r)); float lat = w.y + w.x * .22, v = texture(haze, vec2(w.x * .24 + n.z * .1 + t * .001, lat * .9)).r, band = texture(haze, vec2(.2, lat * .55 + v * .05)).g; vec3 s = mix(pa, pb, smoothstep(.36, .56, band)); s = mix(s, pc, smoothstep(.52, .7, v * .5 + band * .55)); float li = clamp(dot(n, sun) * 1.25 + .1, 0., 1.); c = mix(neb1 * .5, s, floor(li * 14. + hash(q) * .8) / 14.) + pc * pow(1. - n.z, 3.) * li * .9; } else c += pc * exp(-(r - 1.) * 9.) * .3 * clamp(.6 - w.x * .5 - w.y * .5, 0., 1.);
  if (ringed > .5) { vec2 e = vec2(w.x + w.y * .3, (w.y - w.x * .22) * 3.8); float rr = length(e); if (rr > 1.3 && rr < 2.15 && (w.y - w.x * .22 > 0. || r > 1.)) { float k = texture(haze, vec2(rr * .7, .5)).r; float al = smoothstep(.36, .5, k) * .85 * smoothstep(1.3, 1.36, rr) * smoothstep(2.15, 2.05, rr); c = mix(c, mix(pa, pc, k) * (w.x > .1 && r < 1.5 && w.y < 0. ? .5 : .95), al); } }
  vec3 dp = texture(deep, (q + cam * .11 + vec2(200., 0.)) / deepSize).rgb; c = mix(c, dp * deepTint.rgb * (1. + dp), deepTint.a);
  for (int k = 0; k < 2; k++) { float z = k == 0 ? .62 : 1.12, f = k == 0 ? .16 : .34; vec4 s = texture(layer, (q + cam * vec2(f, f * .8) + float(k) * vec2(311., 170.)) / (layerSize * z)); float lum = max(s.r, max(s.g, s.b)), far = k == 0 ? .84 : .69; far *= 1. - smoothstep(.62, .95, lum) * .45; c = mix(c, mix(s.rgb / max(s.a, .01), fog + neb3 * gas * .3, far), step(.5, s.a)); c += fog * (k == 0 ? .1 : .05); }
  return c;
}
void main(){
  vec2 q = floor(uv * res); q.y = res.y - 1. - q.y; vec2 s = vec2(uv.x, 1. - uv.y); vec4 a = texture(A, s), n = texture(N, s), e = texture(E, s); vec3 c;
  vec3 nn = normalize(vec3((n.xy * 255. - 128.) / 127. * step(.5, n.a), .55)); vec3 light = amb + keyc * max(0., dot(nn, normalize(vec3(-.45, -.8, .55)))), spec = keyc * pow(max(0., dot(nn, normalize(vec3(-.3, -.5, .9)))), 18.) * .35, air = vec3(0.);
  for (int i = 0; i < ${MAX_LIGHTS}; i++) { if (float(i) >= count) break; vec3 d = vec3(L[i].xy - q, L[i].w); float r = length(d.xy) / L[i].z; if (r >= 1.) continue; float f = (1. - r) * (1. - r); d = normalize(d); light += C[i] * f * (max(0., dot(nn, d)) * 1.15 + .06); spec += C[i] * f * pow(max(0., dot(nn, normalize(d + vec3(0., 0., 1.)))), 14.) * .9; air += C[i] * f * f * .1; }
  if (a.a > .99) c = a.rgb * (light / (1. + max(0., max(light.r, max(light.g, light.b)) - 1.15) * .6)); else { c = sky(q * zoom) + air * 1.6; if (a.a > .01) c = c * (1. - a.a) + a.rgb * light; } c += spec * smoothstep(.5, 1., n.b) * n.a * .55 * (a.rgb + .15);
  float mist = texture(haze, (q * zoom + cam * 1.15) / 1000. + vec2(t * .004, t * .001)).g; c = mix(c, fog * 1.7 + air * 2., smoothstep(.5, .85, mist) * .2); c = c * (1. - max(e.r, max(e.g, e.b)) * .7) + e.rgb * 1.05; o = vec4(c / (1. + max(0., max(c.r, max(c.g, c.b)) - 1.) * .55), 1.);
}`;
export const BLUR = `#version 300 es
precision highp float; in vec2 uv; out vec4 o; uniform sampler2D src, src2; uniform vec2 step1; uniform float first;
void main(){ vec3 c = vec3(0.); float w[5] = float[](.227, .194, .121, .054, .016); for (int i = -4; i <= 4; i++) { vec2 q = uv + step1 * float(i); vec3 s = texture(src, first > .5 ? vec2(q.x, 1. - q.y) : q).rgb; if (first > .5) { vec3 b = texture(src2, q).rgb; s += max(b - .72, 0.) * 1.1; } c += s * w[abs(i)]; } o = vec4(c, 1.); }`;
export const FINAL = `#version 300 es
precision highp float; in vec2 uv; out vec4 o; uniform sampler2D scene, g1, g2; uniform vec2 res, outp; uniform vec4 wave; uniform float hurt, t;
vec2 sharp(vec2 u){ vec2 z = outp / res, p = u * res, i = floor(p), c = fract(p) - .5, m = max(vec2(0.), .5 - .5 / z); return (i + clamp((c - clamp(c, -m, m)) * z + .5, 0., 1.)) / res; }
void main(){ vec2 u = uv; if (wave.w > 0.) { vec2 d = (uv - wave.xy) * res; float r = length(d), k = exp(-pow((r - wave.z) / 16., 2.)) * wave.w; u -= d / max(r, 1.) * k * 9. / res; }
  vec2 v = uv - .5; float ca = hurt * .004; vec3 c = texture(scene, sharp(u)).rgb; if (hurt > .01) { c.r = texture(scene, sharp(u + v * ca * 2.)).r; c.b = texture(scene, sharp(u - v * ca * 2.)).b; }
  c += texture(g1, u).rgb * .55 + texture(g2, u).rgb * .75; float vg = dot(v, v); c *= 1. - vg * .75; c = mix(c, vec3(.75, .06, .1), clamp(hurt * vg * 2.2, 0., .8)); c = min(c, vec3(1.)); c = mix(c, c * c * (3. - 2. * c), .35); o = vec4(c, 1.); }`;
