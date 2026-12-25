// The acid of the stomach, as a pass of its own between the lit scene and its glow. It is a clear liquid cut open by the glass of the screen, after the picture that the author chose:
// a bright line where it is cut, its surface seen a little from above behind that line, and under it everything that is sunk, bent and tinted with depth.
export const RIPPLES = 10;
export const ACID = `#version 300 es
precision highp float; in vec2 uv; out vec4 o; uniform sampler2D scene, N, mask; uniform vec4 view; uniform vec2 span; uniform float level, t; uniform vec3 rip[${RIPPLES}]; uniform vec3 lamp;
float hash(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(hash(i), hash(i + vec2(1., 0.)), f.x), mix(hash(i + vec2(0., 1.)), hash(i + 1.), f.x), f.y); }
vec3 look(vec2 p){ vec2 u = (p - view.xy) / view.zw; return texture(scene, clamp(vec2(u.x, 1. - u.y), .001, .999)).rgb; }
float wall(vec2 p){ return textureLod(mask, p / vec2(960., 540.3), 0.).r; }
// The line of the surface: the same waves as in the rules, and the rings of what falls in.
float top(float x){ float y = level + 2.2 * sin(x * .043 + t * 2.) + 1.3 * sin(x * .085 - t * 3.) + .5 * sin(x * .31 + t * 5.); for (int i = 0; i < ${RIPPLES}; i++) { vec3 r = rip[i]; if (r.z <= 0.) continue; float d = abs(x - r.x), w = r.y * 95.; y += r.z * 7. * exp(-r.y * 2.6) * exp(-pow((d - w) / 13., 2.)) * cos((d - w) * .32) - r.z * 9. * exp(-r.y * 7.) * exp(-d * d / 60.); } return y; }
// Bubbles that rise, each one a small lens: a rim, a spot of light above and a crescent below.
vec4 bubbles(vec2 p, float s, float S, float v, float least, float seed){
  vec2 q = vec2(p.x + 2.5 * sin(p.y * .05 + t * 1.6 + seed), p.y + t * v), id = floor(q / S); float h = hash(id + seed), g = hash(id.yx + seed + 3.7); if (h < least) return vec4(0.); float r = S * (.07 + .19 * g * g); vec2 c = (id + .3 + .4 * vec2(hash(id + seed + 9.1), hash(id + seed + 5.3))) * S, d = q - c; if (c.y - t * v < s + r * 1.2) return vec4(0.);
  float l = length(d), a = smoothstep(r + .5, r - .5, l), rim = a * smoothstep(r * .62, r, l), spot = smoothstep(r * .34, r * .1, length(d + r * vec2(.34, .4))), low = a * smoothstep(r * .5, r * .95, l) * smoothstep(0., 1., d.y / r);
  return vec4(vec3(.42, .95, .40) * rim * .55 + vec3(.95, 1., .85) * spot * 1.1 + vec3(.75, 1., .5) * low * .6 + vec3(.05, .2, .08) * a, a);
}
void main(){
  vec2 p = view.xy + vec2(uv.x, 1. - uv.y) * view.zw; vec3 was = texture(scene, uv).rgb, c = was; float w = wall(p), s = top(p.x), d = p.y - s; if (w > .98 || d < -40.) { o = vec4(was, 1.); return; }
  float side = min(p.x - span.x, span.y - p.x), near = textureLod(mask, p / vec2(960., 540.3), 4.5).r, px = view.z / float(textureSize(scene, 0).x), back = 25. * smoothstep(-4., 130., side) * (.75 + .25 * smoothstep(100., 600., span.y - span.x));
  float far = level - back + 1.1 * sin(p.x * .019 + t * .7);
  if (d < 0. && p.y > far && back > 1.) {
    // Its surface, up to the far shore. What is nearer than it, such as the ship, hides it.
    float v = clamp((s - p.y) / max(1., s - far), 0., 1.), z = 1. / (v + .22); vec2 k = vec2((p.x - lamp.x) * (.55 + .45 * (1. - v)) + lamp.x, z);
    float a = noise(vec2(k.x * .030 + t * .35, z * 2.6 + t * .9)), b = noise(vec2(k.x * .085 - t * .5, z * 5.2 - t * .7)), g = a * .62 + b * .38;
    vec3 mirror = look(vec2(p.x + (g - .5) * 26., far - (p.y - far) * 5.5 - (b - .5) * 18.));
    vec3 f = mix(vec3(.10, .44, .13), vec3(.015, .15, .07), smoothstep(0., .9, v)) + mirror * vec3(.62, .95, .60) * .75; f += vec3(.62, 1., .28) * smoothstep(.60, .76, g) * (1.05 - v * .6) + vec3(.9, 1., .75) * smoothstep(.76, .86, g) * .8; f = mix(f, f * .55, smoothstep(.42, .25, g)); f += vec3(.35, .85, .32) * exp(-pow((v - 1.) * back / 1.1, 2.)) * .5; f += vec3(1., .62, .2) * exp(-abs(p.x - lamp.x) / 60.) * smoothstep(.45, .75, b) * .55;
    float ahead = smoothstep(.3, .7, texture(N, vec2(uv.x, 1. - uv.y)).a); c = mix(f * .92 + was * .30, was, ahead);
  }
  if (d >= 0.) {
    // Under it: bent, and greener with depth. The light comes in from above, and gathers at the edges as it does in glass.
    float in_ = min(1., d / 14.); vec2 off = vec2(sin(p.y * .105 + t * 1.7) + sin(p.y * .046 - t * 1.1 + p.x * .021), cos(p.x * .071 + t * 1.3)) * 2.1 * in_; vec4 B = vec4(0.); B += bubbles(p, s, 54., 15., .72, 1.); vec4 b2 = bubbles(p, s, 25., 25., .62, 4.); B = B + b2 * (1. - B.a); b2 = bubbles(p, s, 11., 34., .70, 8.); B = B + b2 * (1. - B.a); off += (B.a > .3 ? vec2(3., -3.) : vec2(0.));
    vec2 q = p + off; if (wall(q) > .35) q = p; vec3 deep = look(q) * vec3(.62, 1.12, .66) * exp(-d * vec3(.0085, .0010, .0085)) * 1.5;
    float skin = exp(-d / 9.), high = exp(-d / 62.), mid = exp(-d / 210.); vec3 body = vec3(.004, .055, .030) + vec3(.022, .165, .048) * mid + vec3(.15, .42, .07) * high * .62 + vec3(.46, .82, .14) * skin * .42;
    vec2 m = vec2(p.x + p.y * .22, p.y) + 7. * vec2(sin(p.y * .036 + t * .9), cos(p.x * .031 - t * .8)); float r1 = abs(sin(m.x * .072 + t * .6) + sin(m.y * .094 - t * .8 + m.x * .03) + sin((m.x + m.y) * .051 + t * .5)) / 3., web = pow(1. - r1, 9.);
    float ray = noise(vec2((p.x + d * .34) * .034 + t * .10, 3.)) * noise(vec2((p.x + d * .34) * .093 - t * .16, 9.)), glass = smoothstep(.02, .55, near);
    c = deep + body + vec3(.40, 1., .36) * web * .17 * (.25 + .75 * exp(-d / 130.)) + vec3(.40, .88, .20) * smoothstep(.22, .72, ray) * .32 * exp(-d / 150.) + vec3(.24, .56, .06) * glass * glass * .66 + vec3(1., .58, .16) * exp(-length(p - lamp.xy) / 78.) * .16 * lamp.z;
    c = mix(c, c * .72 + B.rgb * (.55 + .45 * high), B.a);
  }
  // The cut itself: a thread of light, its glow, and small bubbles that hold to it.
  float cell = floor(p.x / 6.5), fh = hash(vec2(cell, 2.)), fr = .8 + 1.9 * fh, fx = (cell + .5 + .3 * sin(t * .7 + fh * 40.)) * 6.5, fl = length(vec2(p.x - fx, d + fr * .25)), foam = step(.45, noise(vec2(cell * .23, floor(t * .4)))) * smoothstep(fr + px, fr, fl) * smoothstep(fr - 1.3, fr, fl), on = smoothstep(-6., 3., side + 6.);
  c += (vec3(.86, 1., .62) * exp(-pow(d / (px * .55 + .55), 2.)) * (.72 + .5 * noise(vec2(p.x * .05 - t * .8, 1.))) + vec3(.52, .98, .18) * exp(-abs(d) / 4.2) * .34 + vec3(.8, 1., .6) * foam * .5) * on;
  o = vec4(mix(c, was, smoothstep(.15, .95, w)), 1.);
}`;
