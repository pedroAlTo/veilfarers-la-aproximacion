// The breath of the Leviathan, as a pass of its own between the lit scene and its glow: a body of energy that is born at the root of its open mouth, behind its teeth, goes out between its lips the way the mouth looks, whatever its angle, and opens until it fills the hall. Whatever is solid stands in front of it.
// `mouth`: where it is born and how strong it is; `way`: which way the mouth looks, how deep it is and half of what there is between its lips; `hall`: half of its height; `shelter`: the bubble that it cannot go into, and its radius; `age`: seconds since it was let go; `far`: how far it goes.
export const BREATH = `#version 300 es
precision highp float; in vec2 uv; out vec4 o; uniform sampler2D scene, N; uniform vec4 view; uniform vec3 mouth, shelter; uniform vec4 way; uniform float hall, t, age, far;
float hash(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(hash(i), hash(i + vec2(1., 0.)), f.x), mix(hash(i + vec2(0., 1.)), hash(i + 1.), f.x), f.y); }
float fbm(vec2 p){ float s = 0., a = .5; for (int i = 0; i < 4; i++) { s += a * noise(p); p = mat2(1.6, 1.2, -1.2, 1.6) * p + 3.1; a *= .5; } return s / .94; }
float thread(vec2 p, float k){ return pow(1. - abs(2. * fbm(p) - 1.), k); }
void main(){
  vec2 p = view.xy + vec2(uv.x, 1. - uv.y) * view.zw; vec3 c = texture(scene, uv).rgb; vec2 dir = way.xy, side = vec2(dir.y, -dir.x), h = p - mouth.xy; float d = dot(h, dir), k = mouth.z; if (d < -10. || k < .003) { o = vec4(c, 1.); return; }
  float e = max(d, 0.), out_ = max(0., e - way.z * .9), u = min(1.4, out_ / 560.), wide = (5. + e * way.w * 1.05 / way.z + hall * 1.35 * (1. - exp(-out_ * out_ / 56000.))) * (.25 + .75 * k), v = (dot(h, side) - 9. * sin(e * .011 - t * 9.) * u) / wide;
  // It turns round the bubble, and leaves calm water behind it.
  vec2 q0 = p - shelter.xy, q = vec2(-dot(q0, dir), dot(q0, side)); float r = length(q), R = shelter.z, calm = 0., rim = 0.; if (R > 0.) { float back = max(0., -q.x), w = R * (1.05 + back * .0011); calm = q.x < 0. ? (1. - smoothstep(w * .3, w * 1.25, abs(q.y))) * exp(-back / 420.) * smoothstep(0., R * 1.2, back) : 0.; calm = max(calm * .85, 1. - smoothstep(R * 1.0, R * 1.13, r)); rim = exp(-pow((r - R * 1.12) / 5., 2.)) * (.35 + .65 * smoothstep(-.4, .8, q.x / max(r, 1.))); v += .42 * q.y / (abs(q.y) + R * .7) * exp(-pow(r / (R * 2.), 2.)); }
  float run = e * .0030 - t * 3.4, warp = fbm(vec2(run * 1.5, v * 2.6 + 4.)) - .5; vec2 s = vec2(run, v * (2.6 + 1.9 * min(1., u)) + warp * 1.1);
  float body = 1. - smoothstep(.62, 1.04, abs(v) + warp * .55), front = smoothstep(0., 150., age * 2100. - e - 90. * fbm(vec2(p.y * .02, t * 7.))) * (1. - smoothstep(far - 6., far + 26., e)), core = exp(-v * v * mix(4., 30., min(1., u))) * mix(1., .8, min(1., u));
  float a = thread(s * vec2(1., 1.7), 7.), b = thread(s * vec2(1.7, 2.6) + 9.3, 9.), m = fbm(s * vec2(.8, 1.2) + 21.), f = thread(vec2(run * 2.4, v * 6. + warp * 3.), 14.);
  vec3 hue = .5 + .5 * cos(6.2832 * (v * .32 + run * .10 + vec3(.72, .38, .02))); // iridescent, like the currents
  vec3 light = vec3(.20, .06, .52) * (.55 + m) + mix(vec3(.62, .20, 1.), hue, .45) * m * m * 1.5 + vec3(1., .34, .86) * a * 1.25 + vec3(.30, .82, 1.) * b * 1.35 + vec3(1., .95, 1.) * (f * .9 + core * (.55 + .6 * m));
  light = light * mix(.95, .8, min(1., u)); light = light / (1. + dot(light, vec3(.26, .32, .18))); light += vec3(1., .72, 1.) * exp(-e / (way.z * .8)) * exp(-v * v * 2.) * .9; float solid = texture(N, vec2(uv.x, 1. - uv.y)).a, on = body * front * min(1., k * 1.6) * (1. - calm) * (1. - solid);
  vec3 halo = vec3(.42, .14, .78) * exp(-max(0., abs(v) - .7) * 4.5) * .2 * front * k * (1. - calm) * (1. - solid * .72);
  c = mix(c, light, on * .94) + halo; c += mix(vec3(.6, .9, 1.), hue, .5) * rim * k * front * .95 * (1. - solid * .5); o = vec4(c, 1.);
}`;
