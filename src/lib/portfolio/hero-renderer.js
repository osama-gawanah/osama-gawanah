var t=8,n=4,r=24,i=1.2,a=.7,o=.015,s=2.4,c=.3,l=60,u=100,d=16,f=.78,p=[`#1e3fd8`,`#f6f8ff`,`#a5d8ff`,`#38bdf8`],m=` =+xX0S8#@`,h=`"Geist Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`,g={horizon:0,pinch:1,rise:2,eclipse:3},_={none:0,wave:1,burst:2},v=`#version 300 es
out vec2 vUv;
void main() {
  vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  vUv = p;
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`,y=`
float hash12(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * 0.1031);
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}
`,ee=`#version 300 es
precision highp float;
precision highp int;
uniform float uAspect;
uniform float uTime;
uniform int uShape;
uniform vec3 uRamp[8];
uniform int uCount;
uniform float uScale;
uniform float uSoftness;
uniform float uFlow;
uniform vec2 uSeed;
uniform vec4 uTrail[24];
uniform float uRadius;
uniform vec4 uClicks[4];
uniform int uClickEffect;
uniform float uIntro;
uniform float uFrame;
uniform vec4 uMask;
uniform vec2 uMaskCurve;
uniform vec2 uMaskFoot;
in vec2 vUv;
layout(location = 0) out vec4 outColor;
layout(location = 1) out vec4 outAux;
${y}
vec2 hash22(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * vec3(0.1031, 0.103, 0.0973));
  q += dot(q, q.yzx + 33.33);
  return fract((q.xx + q.yz) * q.zy) * 2.0 - 1.0;
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  float a = dot(hash22(i), f);
  float b = dot(hash22(i + vec2(1.0, 0.0)), f - vec2(1.0, 0.0));
  float c = dot(hash22(i + vec2(0.0, 1.0)), f - vec2(0.0, 1.0));
  float d = dot(hash22(i + vec2(1.0, 1.0)), f - vec2(1.0, 1.0));
  return 0.5 + 0.5 * mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

vec3 labToRgb(vec3 lab) {
  float l = lab.x + 0.3963377774 * lab.y + 0.2158037573 * lab.z;
  float m = lab.x - 0.1055613458 * lab.y - 0.0638541728 * lab.z;
  float s = lab.x - 0.0894841775 * lab.y - 1.2914855480 * lab.z;
  l = l * l * l;
  m = m * m * m;
  s = s * s * s;
  return vec3(
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s
  );
}

vec3 encode(vec3 c) {
  c = clamp(c, 0.0, 1.0);
  return mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c));
}

vec3 horizon(vec2 p, float time, out float order) {
  float span = 0.5 * max(uAspect, 1.0);
  float x = p.x / span;
  float arch = -0.17 - 0.2 * x * x + 0.02 * sin(time * 0.6);
  float soft = mix(0.05, 0.22, uSoftness);
  float edge = p.y - arch;
  float rim = 0.38 * smoothstep(-soft, 0.42, edge);
  vec2 sun = vec2(0.08 * sin(time * 0.31) * span, 0.58);
  float spread = length((p - sun) / vec2(0.95 * span, 0.75));
  float sky = mix(0.55, 1.0, smoothstep(0.2, 0.95, spread));
  order = clamp(edge * 1.3, 0.0, 1.0);
  return vec3(rim, sky, smoothstep(0.18, 0.62, edge));
}

vec3 pinch(vec2 p, float time, out float order) {
  float span = 0.5 * max(uAspect, 0.75);
  float x = p.x / span;
  float sway = 0.02 * sin(x * 1.7 + time * 0.55);
  float breathe = 1.0 + 0.06 * sin(time * 0.8);
  float width = (0.13 + 0.22 * x * x) * breathe * mix(0.85, 1.2, uSoftness);
  float y = abs(p.y - sway) / width;
  float t = exp(-pow(y, 2.2)) * (0.42 + 0.58 * exp(-x * x * 1.8));
  order = clamp(abs(p.y - sway) * 2.4 + abs(x) * 0.3, 0.0, 1.0);
  return vec3(t, t, 0.0);
}

vec3 rise(vec2 p, float time, out float order) {
  float wide = max(uAspect, 0.9);
  vec2 center = vec2(0.05 * sin(time * 0.45) * wide, -0.7);
  vec2 radius = vec2(0.82 * wide, 0.64 * (1.0 + 0.04 * sin(time * 0.8)));
  float d = length((p - center) / radius);
  float soft = mix(0.6, 1.15, uSoftness);
  float t = clamp(pow(clamp(1.0 - d, 0.0, 1.0), soft) * 1.35, 0.0, 1.0);
  order = clamp((d - 0.2) * 1.3, 0.0, 1.0);
  return vec3(t, t, 0.0);
}

vec3 eclipse(vec2 p, float time, out float order) {
  float fit = min(1.0, uAspect * 1.25);
  float r = 0.23 * fit * (1.0 + 0.015 * sin(time * 0.9));
  float angle = atan(p.y, p.x);
  float rays = noise(vec2(cos(angle), sin(angle)) * 2.2 + time * 0.08) * 0.8 + 0.6;
  float d = length(p) - r;
  float reach = mix(0.07, 0.15, uSoftness) * rays * fit;
  float t = smoothstep(-0.006, 0.006 + 0.02 * uSoftness, d) * exp(-max(d, 0.0) / reach);
  order = clamp(d * 2.0, 0.0, 1.0);
  return vec3(t, t, 0.0);
}

vec4 tone(float t) {
  float x = smoothstep(0.3, 1.0, t) * float(uCount - 1);
  int index = int(floor(x));
  return vec4(mix(uRamp[index], uRamp[min(index + 1, uCount - 1)], fract(x)), smoothstep(0.0, 0.38, t));
}

// uMask: the edge's height over the band and at the left side, the fade's depth (all in canvas heights, from the
// bottom) and on/off. uMaskCurve: how far across the edge lands in the band, and how much it moves. uMaskFoot: the
// hero's foot and the band's height: the fill's lower edge is a slow wave inside the band's lower third that fades
// out well above the foot, so it never ends on a straight line.
float maskTop(float x, float time) {
  float land = max(uMaskCurve.x * (1.0 + 0.07 * uMaskCurve.y * sin(time * 0.37)), 0.001);
  // A rounded shoulder, not a ramp: level where it leaves the side, curving round, then level again into the band.
  float across = clamp(x / land, 0.0, 1.0);
  float fall = 1.0 - pow(1.0 - across * across, 1.5);
  float swell = noise(vec2(x * 2.2 - time * 0.16, time * 0.21)) + 0.5 * noise(vec2(x * 5.0 + time * 0.27, 7.3 - time * 0.18)) - 0.75;
  float top = mix(uMask.y, uMask.x, fall) + swell * uMaskCurve.y * uMask.z * mix(1.1, 0.5, fall);
  return mix(uMask.x * 0.6, top, 1.0 - pow(1.0 - uIntro, 3.0));
}

float mask(vec2 uv, float time) {
  if (uMask.w < 0.5) return 1.0;
  float top = maskTop(uv.x, time);
  float slope = (maskTop(uv.x + 0.004, time) - top) / (0.004 * uAspect);
  float drift = time * uMaskCurve.y;
  float wave = 0.5 + 0.32 * sin(uv.x * 3.4 + drift * 0.21 + 1.0) + 0.18 * sin(uv.x * 7.3 - drift * 0.17);
  float low = uMaskFoot.x + uMaskFoot.y * 0.3 * wave;
  return smoothstep(0.0, uMask.z, (top - uv.y) / sqrt(1.0 + slope * slope)) * smoothstep(low, low + uMaskFoot.y * 0.42, uv.y);
}

void main() {
  vec2 p = (vUv - 0.5) * vec2(uAspect, 1.0);
  float time = uTime;
  vec2 q = p / uScale;
  vec2 warp = vec2(
    noise(q * 1.6 + uSeed + vec2(0.0, time * 0.3)),
    noise(q * 1.6 + uSeed.yx + vec2(4.3, -time * 0.24))
  ) - 0.5;
  q += warp * uFlow * (uShape == 3 ? 0.04 : 0.18);
  float order = 0.0;
  vec3 shape;
  if (uShape == 0) shape = horizon(q, time, order);
  else if (uShape == 1) shape = pinch(q, time, order);
  else if (uShape == 2) shape = rise(q, time, order);
  else shape = eclipse(q, time, order);

  float reveal = clamp((uIntro * 1.45 - order) / 0.45, 0.0, 1.0);
  reveal = reveal * reveal * (3.0 - 2.0 * reveal);

  float scramble = 0.0;
  for (int i = 0; i < 24; i++) {
    vec4 point = uTrail[i];
    if (point.z <= 0.0) continue;
    vec2 d = p - point.xy;
    scramble = max(scramble, point.z * exp(-dot(d, d) / (uRadius * uRadius)));
  }
  for (int i = 0; i < 4; i++) {
    vec4 c = uClicks[i];
    if (c.w <= 0.0) continue;
    float d = length(p - c.xy);
    if (uClickEffect == 1) {
      scramble = max(scramble, exp(-pow((d - c.z * 0.75) / 0.06, 2.0)) * c.w);
    } else if (uClickEffect == 2) {
      float size = 0.08 + 0.22 * (1.0 - exp(-c.z * 5.0));
      scramble = max(scramble, (1.0 - smoothstep(size * 0.6, size, d)) * c.w);
    }
  }
  vec2 t = clamp(shape.xy * mix(0.7, 1.0, reveal), 0.0, 1.0);
  vec4 mixed = mix(tone(t.x), tone(t.y), shape.z);
  vec3 color = encode(labToRgb(mixed.rgb));
  float alpha = mixed.a * reveal * mask(vUv, time);
  float dither = (hash12(gl_FragCoord.xy + uFrame * 13.7) - 0.5) / 255.0;
  outColor = clamp(vec4(color * alpha + dither, alpha + dither), 0.0, 1.0);
  outAux = vec4(reveal, scramble, 0.0, 1.0);
}`,b=`
uniform sampler2D uField;
uniform sampler2D uAux;
uniform sampler2D uAtlas;
uniform vec2 uResolution;
uniform vec2 uCell;
uniform vec2 uOffset;
uniform vec2 uAtlasGrid;
uniform float uCount;
uniform float uDensity;
uniform float uOpacity;
uniform float uFlicker;
uniform float uDepth;
uniform float uGlyphTime;
uniform float uSeedValue;
uniform float uLight;
uniform vec4 uHover;
${y}
float sampleGlyph(float index, vec2 local, vec2 coord, float soft) {
  float column = mod(index, uAtlasGrid.x);
  float row = floor(index / uAtlasGrid.x);
  vec2 atlasUv = vec2((column + local.x) / uAtlasGrid.x, (row + 1.0 - local.y) / uAtlasGrid.y);
  vec2 continuous = coord / uAtlasGrid;
  float scale = exp2(soft);
  return textureGrad(uAtlas, atlasUv, dFdx(continuous) * scale, dFdy(continuous) * scale).a;
}

vec4 glyphAt(vec2 px) {
  vec2 coord = (px - uOffset) / uCell;
  vec2 cell = floor(coord);
  vec2 local = coord - cell;
  vec2 uv = clamp(((cell + 0.5) * uCell + uOffset) / uResolution, vec2(0.0), vec2(1.0));
  vec4 field = texture(uField, uv);
  vec4 aux = texture(uAux, uv);
  vec3 visible = uLight > 0.5 ? field.rgb + (1.0 - field.a) : field.rgb;
  float luma = dot(visible, vec3(0.2126, 0.7152, 0.0722));
  float value = uLight > 0.5 ? clamp((1.0 - luma) * 1.5, 0.0, 1.0) : luma;
  float pick = hash12(cell + uSeedValue * 7.31);
  float level = hash12(cell * 1.73 + 4.1 + uSeedValue);
  float tick = floor(uGlyphTime * 9.0 + level * 9.0);
  float wobble = (hash12(cell * 2.31 + tick * 17.7) - 0.5) * uFlicker * 0.4 + (level - 0.5) * 0.1;
  float tone = clamp(pow(value, 0.75) + wobble, 0.0, 1.0);
  float index = floor(tone * (uCount - 1.0) + 0.5);
  float decode = max(aux.g, 1.0 - aux.r);
  if (decode > 0.02) {
    float frame = floor(uGlyphTime * 20.0);
    if (hash12(cell * 3.7 + frame * 5.3) < decode * 1.25) index = 1.0 + floor(hash12(cell + frame * 1.37) * (uCount - 1.0));
  }
  float present = step(pick, uDensity * mix(1.0, 0.3 + tone * 1.1, 0.55));
  float cutoff = smoothstep(0.03, 0.1, value);
  float focus = step(hash12(cell * 0.71 + 9.2 + uSeedValue), uDepth);
  float coverage = sampleGlyph(index, local, coord, focus * 1.2);
  float alpha = uOpacity * present * cutoff * coverage * mix(1.0, 0.35 + 0.65 * level, 0.55) * (1.0 - focus * 0.5);
  // aux.g is how much the pointer's trail or a click is stirring this cell.
  float hot = uHover.a * smoothstep(0.04, 0.5, aux.g);
  if (uLight < 0.5) {
    vec3 light = mix(field.rgb * 0.55 + vec3(0.03) * field.a, uHover.rgb, hot);
    return vec4(light * alpha, mix(0.6 * field.a, 1.0, hot) * alpha);
  }
  vec3 ink = mix(visible * 0.8, uHover.rgb, hot);
  return vec4(ink * alpha, alpha);
}
`,te=`#version 300 es
precision highp float;
uniform float uDownscale;
in vec2 vUv;
out vec4 outColor;
${b}
void main() {
  outColor = glyphAt(gl_FragCoord.xy * uDownscale);
}`,ne=`#version 300 es
precision highp float;
uniform sampler2D uSource;
uniform vec2 uStep;
in vec2 vUv;
out vec4 outColor;
void main() {
  vec4 sum = texture(uSource, vUv) * 0.2270270270;
  sum += texture(uSource, vUv + uStep * 1.3846153846) * 0.3162162162;
  sum += texture(uSource, vUv - uStep * 1.3846153846) * 0.3162162162;
  sum += texture(uSource, vUv + uStep * 3.2307692308) * 0.0702702703;
  sum += texture(uSource, vUv - uStep * 3.2307692308) * 0.0702702703;
  outColor = sum;
}`,re=`#version 300 es
precision highp float;
uniform sampler2D uHalo;
uniform float uGlow;
uniform float uGradient;
uniform float uGrain;
uniform float uFrame;
in vec2 vUv;
out vec4 outColor;
${b}
void main() {
  vec4 base = texture(uField, vUv) * uGradient;
  vec4 glyph = glyphAt(gl_FragCoord.xy);
  vec4 halo = texture(uHalo, vUv) * uGlow;
  vec4 color;
  if (uLight < 0.5) {
    color = base + glyph + halo;
  } else {
    color = glyph + base * (1.0 - glyph.a);
    color += halo * 0.6 * (1.0 - color.a);
  }
  float grain = (hash12(gl_FragCoord.xy + uFrame * vec2(17.0, 59.0)) + hash12(gl_FragCoord.xy * 1.31 + uFrame * 7.0) - 1.0) * uGrain;
  float body = clamp(color.a, 0.0, 1.0);
  color.rgb += grain * (0.25 + body) * 0.5;
  color.a = clamp(color.a, 0.0, 1.0);
  color.rgb = clamp(color.rgb, 0.0, color.a);
  outColor = color;
}`,x=(e,t,n)=>Math.min(n,Math.max(t,e)),S=e=>e<=.04045?e/12.92:((e+.055)/1.055)**2.4,ie=([e,t,n])=>{let r=S(e),i=S(t),a=S(n),o=Math.cbrt(.4122214708*r+.5363325363*i+.0514459929*a),s=Math.cbrt(.2119034982*r+.6806995451*i+.1073969566*a),c=Math.cbrt(.0883024619*r+.2817188376*i+.6299787005*a);return[.2104542553*o+.793617785*s-.0040720468*c,1.9779984951*o-2.428592205*s+.4505937099*c,.0259040371*o+.7827717662*s-.808675766*c]},C=(e,t,n)=>{let r=e.createShader(t);return r?(e.shaderSource(r,n),e.compileShader(r),r):null},w=(e,t)=>{let n=C(e,e.VERTEX_SHADER,v),r=C(e,e.FRAGMENT_SHADER,t),i=e.createProgram();return!n||!r||!i?null:(e.attachShader(i,n),e.attachShader(i,r),e.linkProgram(i),e.deleteShader(n),e.deleteShader(r),{program:i,uniforms:{}})},T=(e,t)=>{if(!e.getProgramParameter(t.program,e.LINK_STATUS))return!1;let n=e.getProgramParameter(t.program,e.ACTIVE_UNIFORMS);for(let r=0;r<n;r++){let n=e.getActiveUniform(t.program,r);if(!n)continue;let i=n.name.replace(/\[0\]$/,``);t.uniforms[i]=e.getUniformLocation(t.program,i)}return!0},E=(e,t)=>({textures:Array.from({length:t},()=>{let t=e.createTexture();return e.bindTexture(e.TEXTURE_2D,t),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),t}),framebuffer:e.createFramebuffer(),width:0,height:0}),D=(e,t,n,r)=>{(t.width!==n||t.height!==r)&&(t.width=n,t.height=r,e.bindFramebuffer(e.FRAMEBUFFER,t.framebuffer),t.textures.forEach((t,i)=>{e.bindTexture(e.TEXTURE_2D,t),e.texImage2D(e.TEXTURE_2D,0,e.RGBA8,n,r,0,e.RGBA,e.UNSIGNED_BYTE,null),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+i,e.TEXTURE_2D,t,0)}),e.bindFramebuffer(e.FRAMEBUFFER,null))},ae=(e,t,n)=>{let r=[...new Set([...t].filter(e=>e!==`
`&&e!==`\r`))];r.length||r.push(` `);let i=`300 ${Math.round(u*f)}px ${n}`,a=Math.min(d,r.length),o=Math.ceil(r.length/a),s=document.createElement(`canvas`);s.width=l*a,s.height=u*o;let c=s.getContext(`2d`);c&&(c.font=i,c.textAlign=`center`,c.textBaseline=`middle`,c.fillStyle=`#fff`,r.forEach((e,t)=>{let n=t%a,r=Math.floor(t/a);c.fillText(e,n*l+l/2,r*u+u/2+3)}));let p=e.createTexture();return e.bindTexture(e.TEXTURE_2D,p),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.texImage2D(e.TEXTURE_2D,0,e.RGBA8,e.RGBA,e.UNSIGNED_BYTE,s),e.generateMipmap(e.TEXTURE_2D),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),{texture:p,count:r.length,grid:[a,o]}};function O(e={}){let{colors:n=p,shape:r=`horizon`,characters:i=m,cellSize:a=18,density:o=.8,glyphOpacity:s=.85,glow:c=.2,depthOfField:l=0,flicker:u=.2,softness:d=.5,scale:f=1,flow:v=.5,speed:y=1,gradientOpacity:ee=.9,grain:b=.08,variation:te=0,mouseInteraction:ne=!0,scrambleRadius:re=.1,clickEffect:S=`wave`,intro:ie=!0,mask:C=null,hoverColor:w=``,hoverPalette:T=null,lightMode:E=!1,fontFamily:D=h,dpr:ae}=e,O=(Array.isArray(n)&&n.length?n:p).slice(0,t),k=O.length>1?O:[O[0],O[0]],A=Array.isArray(T)&&T.length?T:null;return{colors:k,hoverPalette:A&&k.map((e,t)=>A[Math.round(t*(A.length-1)/(k.length-1))]),shape:g[r]??0,characters:i||m,cellSize:x(a,6,64),density:x(o,0,1),glyphOpacity:x(s,0,1),glow:x(c,0,2),depthOfField:x(l,0,1),flicker:x(u,0,1),softness:x(d,0,1),scale:x(f,.4,2.5),flow:x(v,0,2),speed:Math.max(0,y),gradientOpacity:x(ee,0,1),grain:x(b,0,.4),variation:Math.max(0,te),mouseInteraction:ne,scrambleRadius:x(re,.02,.4),clickEffect:_[S]??1,intro:ie,mask:C,hoverColor:w,lightMode:E,fontFamily:D||h,dpr:ae}}function k(e,t,d){let f=t?.getContext(`webgl2`,{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1});if(!e||!t||!f)return null;let p=f.getExtension(`KHR_parallel_shader_compile`),m=w(f,ee),h=w(f,te),g=w(f,ne),_=w(f,re);if(!m||!h||!g||!_)return null;let v=[m,h,g,_];if(!p&&!v.every(e=>T(f,e)))return v.forEach(e=>f.deleteProgram(e.program)),null;let y=f.createVertexArray(),b=E(f,2),S=E(f,1),C=E(f,1),O,k=new Map,A=e=>{let t=String(e),n=k.get(t);if(n)return n;let r=[0,0,0],i=/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(t.trim());if(i){let e=i[1].length===3?[...i[1]].map(e=>e+e).join(``):i[1];r=[0,2,4].map(t=>parseInt(e.slice(t,t+2),16)/255)}else if(O??=document.createElement(`canvas`).getContext(`2d`,{willReadFrequently:!0}),O){O.clearRect(0,0,1,1),O.fillStyle=`#000000`,O.fillStyle=t,O.fillRect(0,0,1,1);let[e,n,i]=O.getImageData(0,0,1,1).data;r=[e/255,n/255,i/255]}return k.set(t,r),r},j=window.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches??!1,M={width:1,height:1,ratio:1},N=new Float32Array(24),P=new Float32Array(24),F=new Float32Array(24),I=new Uint8Array(4),L=new Float32Array(16),R=[],z=new Float32Array(96),B=[],V={x:0,y:0,u:0,v:0,inside:!1,mouse:!1,clientX:0,clientY:0},H=0,U=!1,W=null,oe=``,se=``,ce=0,le=0,G=d.current.intro&&!j?0:1,K=0,q=0,J=0,Y=0,X=!0,Z=!1,Q=!p,ue=()=>!p||v.every(e=>f.getProgramParameter(e.program,p.COMPLETION_STATUS_KHR)),de=()=>{f.isContextLost()||(!Q&&!ue()?requestAnimationFrame(de):v.forEach(e=>f.deleteProgram(e.program)))},fe=()=>{let e=d.current,t=`${e.fontFamily}|${e.characters}`;t===oe&&W||(oe=t,W&&f.deleteTexture(W.texture),W=ae(f,e.characters,e.fontFamily),document.fonts?.load?.(`300 64px ${e.fontFamily}`,e.characters).then(()=>{Z||oe!==t||(W&&f.deleteTexture(W.texture),W=ae(f,e.characters,e.fontFamily),ge())},()=>{}))},pe=()=>{let e=d.current,t=`${e.colors.join(`,`)}|${e.hoverPalette?.join(`,`)??``}`;t!==se&&(se=t,e.colors.forEach((e,t)=>P.set(ie(A(e)),t*3)),(e.hoverPalette??e.colors).forEach((e,t)=>F.set(ie(A(e)),t*3)));for(let e=0;e<N.length;e++)N[e]=P[e]+(F[e]-P[e])*H},me=()=>{if(!d.current.hoverPalette||!V.mouse||!V.inside){U=!1;return}let e=Math.min(b.width-1,Math.floor(V.u*b.width)),t=Math.min(b.height-1,Math.floor(V.v*b.height));f.readBuffer(f.COLOR_ATTACHMENT0),f.readPixels(e,t,1,1,f.RGBA,f.UNSIGNED_BYTE,I),U=I[3]>(U?15:38)},he=(e,t,n)=>{if(!W)return;let r=d.current,i=e.uniforms,a=r.cellSize*M.ratio,o=l/u*a;f.activeTexture(f.TEXTURE0),f.bindTexture(f.TEXTURE_2D,b.textures[0]),f.uniform1i(i.uField,0),f.activeTexture(f.TEXTURE1),f.bindTexture(f.TEXTURE_2D,b.textures[1]),f.uniform1i(i.uAux,1),f.activeTexture(f.TEXTURE2),f.bindTexture(f.TEXTURE_2D,W.texture),f.uniform1i(i.uAtlas,2),f.uniform2f(i.uResolution,t,n),f.uniform2f(i.uCell,o,a),f.uniform2f(i.uOffset,(t-Math.ceil(t/o)*o)/2,(n-Math.ceil(n/a)*a)/2),f.uniform2f(i.uAtlasGrid,W.grid[0],W.grid[1]),f.uniform1f(i.uCount,W.count),f.uniform1f(i.uDensity,r.density),f.uniform1f(i.uOpacity,r.glyphOpacity),f.uniform1f(i.uFlicker,j?0:r.flicker),f.uniform1f(i.uDepth,r.depthOfField),f.uniform1f(i.uGlyphTime,le),f.uniform1f(i.uSeedValue,r.variation),f.uniform1f(i.uLight,+!!r.lightMode);let s=r.hoverColor?A(r.hoverColor):null;f.uniform4f(i.uHover,s?s[0]:0,s?s[1]:0,s?s[2]:0,+!!s)},ge=()=>{if(!Q)return;let e=d.current,n=M.width/M.height;fe(),pe(),f.bindVertexArray(y),f.disable(f.BLEND),f.bindFramebuffer(f.FRAMEBUFFER,b.framebuffer),f.drawBuffers([f.COLOR_ATTACHMENT0,f.COLOR_ATTACHMENT1]),f.viewport(0,0,b.width,b.height),f.useProgram(m.program);let r=m.uniforms;if(f.uniform1f(r.uAspect,n),f.uniform1f(r.uTime,ce),f.uniform1i(r.uShape,e.shape),f.uniform3fv(r.uRamp,N),f.uniform1i(r.uCount,e.colors.length),f.uniform1f(r.uScale,e.scale),f.uniform1f(r.uSoftness,e.softness),f.uniform1f(r.uFlow,e.flow),f.uniform2f(r.uSeed,e.variation*3.17,e.variation*1.91),f.uniform4fv(r.uTrail,z),f.uniform1f(r.uRadius,e.scrambleRadius),f.uniform4fv(r.uClicks,L),f.uniform1i(r.uClickEffect,e.clickEffect),f.uniform1f(r.uIntro,G),f.uniform1f(r.uFrame,K),e.mask){let t=M.height/(1+e.mask.shift/100),n=M.height-t;f.uniform4f(r.uMask,(n+e.mask.band)/M.height,(n+t-e.mask.top)/M.height,Math.max(e.mask.fade,1)/M.height,1),f.uniform2f(r.uMaskCurve,e.mask.curve,e.mask.motion),f.uniform2f(r.uMaskFoot,n/M.height,e.mask.band/M.height)}else f.uniform4f(r.uMask,0,0,0,0);f.drawArrays(f.TRIANGLES,0,3),me();let i=e.glow>.001;i&&(f.bindFramebuffer(f.FRAMEBUFFER,S.framebuffer),f.drawBuffers([f.COLOR_ATTACHMENT0]),f.viewport(0,0,S.width,S.height),f.useProgram(h.program),he(h,t.width,t.height),f.uniform1f(h.uniforms.uDownscale,t.width/S.width),f.drawArrays(f.TRIANGLES,0,3),f.useProgram(g.program),f.activeTexture(f.TEXTURE0),f.uniform1i(g.uniforms.uSource,0),f.bindFramebuffer(f.FRAMEBUFFER,C.framebuffer),f.bindTexture(f.TEXTURE_2D,S.textures[0]),f.uniform2f(g.uniforms.uStep,1/S.width,0),f.drawArrays(f.TRIANGLES,0,3),f.bindFramebuffer(f.FRAMEBUFFER,S.framebuffer),f.bindTexture(f.TEXTURE_2D,C.textures[0]),f.uniform2f(g.uniforms.uStep,0,1/S.height),f.drawArrays(f.TRIANGLES,0,3)),f.bindFramebuffer(f.FRAMEBUFFER,null),f.viewport(0,0,t.width,t.height),f.useProgram(_.program),he(_,t.width,t.height);let a=_.uniforms;f.activeTexture(f.TEXTURE3),f.bindTexture(f.TEXTURE_2D,S.textures[0]),f.uniform1i(a.uHalo,3),f.uniform1f(a.uGlow,i?e.glow:0),f.uniform1f(a.uGradient,e.gradientOpacity),f.uniform1f(a.uGrain,e.grain),f.uniform1f(a.uFrame,K),f.drawArrays(f.TRIANGLES,0,3)},_e=()=>{let n=d.current;M.width=Math.max(1,e.clientWidth),M.height=Math.max(1,e.clientHeight),M.ratio=Math.min(n.dpr||window.devicePixelRatio||1,2),t.width=Math.max(1,Math.round(M.width*M.ratio)),t.height=Math.max(1,Math.round(M.height*M.ratio)),D(f,b,Math.max(1,Math.round(t.width/2)),Math.max(1,Math.round(t.height/2)));let r=Math.max(1,Math.round(t.width/4)),i=Math.max(1,Math.round(t.height/4));D(f,S,r,i),D(f,C,r,i),ge(),$()},ve=e=>{for(B.forEach(t=>{t.age+=e});B.length&&B[B.length-1].age>a;)B.pop();for(let e=0;e<r;e++){let t=B[e];if(!t){z[e*4+2]=0;continue}let n=1-t.age/a;z.set([t.x,t.y,n*n,0],e*4)}for(R.forEach(t=>{t.age+=e});R.length&&R[R.length-1].age>i;)R.pop();for(let e=0;e<n;e++){let t=R[e];if(!t){L[e*4+3]=0;continue}let n=t.age/i,r=Math.min(1,t.age/.08)*(1-n)*(1-n);L.set([t.x,t.y,t.age,r],e*4)}},ye=e=>{if(J=0,Z||!X||document.hidden)return;if(!Q){if(!f.isContextLost()&&!ue()){J=requestAnimationFrame(ye);return}if(!v.every(e=>T(f,e))){Oe();return}Q=!0}let t=d.current,n=Y?x((e-Y)/1e3,.001,.05):1/60;Y=e,j||(ce+=n*t.speed*.5,le+=n*Math.max(t.speed,.15)),G<1&&(G=Math.min(1,G+n/s)),q+=n,!j&&q>1/24&&(q=0,K=(K+1)%97),ve(n),V.mouse&&be();let r=+!!U;H=j?r:H+(r-H)*(1-Math.exp(-n/c)),Math.abs(r-H)<.002&&(H=r),ge(),!j||G<1||R.length>0||B.length>0||H!==+!!U?J=requestAnimationFrame(ye):Y=0};function $(){!J&&!Z&&X&&!document.hidden&&(J=requestAnimationFrame(ye))}let be=()=>{let t=e.getBoundingClientRect(),n=(V.clientX-t.left)/Math.max(1,t.width),r=1-(V.clientY-t.top)/Math.max(1,t.height),i=t.width/Math.max(1,t.height);V.inside=n>=0&&n<=1&&r>=0&&r<=1,V.x=(n-.5)*i,V.y=r-.5,V.u=n,V.v=r},xe=e=>{V.clientX=e.clientX,V.clientY=e.clientY,V.mouse=e.pointerType===`mouse`,be()},Se=e=>{xe(e);let t=d.current;if(t.hoverPalette&&V.mouse&&$(),!V.inside||!t.mouseInteraction||j)return;let n=B[0],i=n?Math.hypot(V.x-n.x,V.y-n.y):1/0;if(!(i<o)){if(n&&n.age<.1){let e=Math.min(6,Math.floor(i/(o*2)));for(let t=1;t<=e;t++){let r=t/(e+1);B.unshift({x:n.x+(V.x-n.x)*r,y:n.y+(V.y-n.y)*r,age:0})}}B.unshift({x:V.x,y:V.y,age:0}),B.length=Math.min(B.length,r),$()}},Ce=e=>{xe(e);let t=d.current;V.inside&&t.clickEffect&&!j&&(R.unshift({x:V.x,y:V.y,age:0}),R.length>n&&R.pop(),$())},we=e=>{e.relatedTarget||(V.mouse=!1,V.inside=!1,$())},Te=()=>{Y=0,$()},Ee=new ResizeObserver(_e);Ee.observe(e);let De=new IntersectionObserver(e=>{X=e.some(e=>e.isIntersecting),X&&(Y=0,$())});De.observe(e),window.addEventListener(`pointermove`,Se,{passive:!0}),window.addEventListener(`pointerdown`,Ce,{passive:!0}),window.addEventListener(`pointerout`,we,{passive:!0}),document.addEventListener(`visibilitychange`,Te),_e();let Oe=()=>{Z||(Z=!0,cancelAnimationFrame(J),Ee.disconnect(),De.disconnect(),window.removeEventListener(`pointermove`,Se),window.removeEventListener(`pointerdown`,Ce),window.removeEventListener(`pointerout`,we),document.removeEventListener(`visibilitychange`,Te),[b,S,C].forEach(e=>{e.textures.forEach(e=>f.deleteTexture(e)),f.deleteFramebuffer(e.framebuffer)}),W&&f.deleteTexture(W.texture),f.deleteVertexArray(y),t.isConnected?de():(v.forEach(e=>f.deleteProgram(e.program)),f.getExtension(`WEBGL_lose_context`)?.loseContext()))};return{dispose:Oe,wake:$}}var j=`ـ`,M=new Set(Array.from(`بتثجحخسشصضطظعغفقكلمنهيىئپچگکی`)),N=new Set(Array.from(`سشصض`)),P=/[ً-ٰٟۖ-ۭ]/,F=/[ؠ-يٱ-ۓۺ-ۿ]/;function I(e){let t=Array.from(e),n=t.indexOf(j);if(n>=0)return n;let r=-1;for(let e=0;e<t.length;e++){if(!M.has(t[e]))continue;let n=e+1;for(;n<t.length&&P.test(t[n]);)n++;if(!(n>=t.length||!F.test(t[n])||t[n]===`ء`)){if(N.has(t[e]))return n;r<0&&(r=n)}}return r}function L(e,t){let n=Array.from(e);return n.splice(I(e),0,j.repeat(t)),n.join(``)}var R=e=>{let t=e.map(e=>e.getBoundingClientRect());return Math.max(...t.map(e=>e.right))-Math.min(...t.map(e=>e.left))};function z(e){let t=Array.from(e.querySelectorAll(`.hc__line`)),n=[];for(let e of t){e.style.wordSpacing=``;let t=NaN;for(let r of e.querySelectorAll(`.hc__word`)){r.textContent=r.dataset.word??``;let e=Math.round(r.getBoundingClientRect().top);e!==t&&n.push([]),t=e,n[n.length-1].push(r)}}if(n.length<1)return;let r=Number.parseFloat(getComputedStyle(e).fontSize),i=e.parentElement,a=getComputedStyle(i),o=i.clientWidth-Number.parseFloat(a.paddingLeft)-Number.parseFloat(a.paddingRight),s=n.map(R),c=i.querySelector(`.hc__lede`),l=Math.max(...s),u=Math.min(o,Math.max(l,Math.min(l*1.4,c?.getBoundingClientRect().width??0)));n.forEach((e,t)=>{let n=u-s[t],i=e.find(e=>I(e.textContent??``)>=0);if(n<1||!i)return;let a=i.textContent??``,c=i.getBoundingClientRect().width,l=e=>(i.textContent=e>0?L(a,e):a,i.getBoundingClientRect().width-c),d=l(1),f=l(2)-d;if(d<.5||f<.5){l(0);return}let p=e.length-1,m=p>0&&e[0].parentElement?.querySelectorAll(`.hc__word`).length===e.length,h=Math.max(0,1+Math.floor((n-d)/f)),g=m?Math.max(0,1+Math.round((n-d)/f)):h;s[t]+l(g)>o&&(g=h);let _=l(g);m&&(e[0].parentElement.style.wordSpacing=`${(n-_)/p/r}em`)})}export { k as createHeroRenderer, O as normalizeHeroConfig, z as fitHeroTitle };