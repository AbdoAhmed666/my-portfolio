(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,9565,e=>{"use strict";var t=e.i(43476),r=e.i(71645),o=e.i(75056),a=e.i(25234),i=e.i(28600),l=e.i(90072),n=e.i(25244),s=e.i(16022),c=e.i(27304),d=e.i(41330),u=e.i(75157),m=e.i(8684),h=e.i(76304),f=e.i(29736);let p={"ai-sales-assistant":{x:-.4,z:-.3,turn:.32,view:.1},"shop-assistant":{x:5.4,z:2.8,turn:.4,view:-.1},"ai-interview-agent":{x:-2.05,z:5.85,turn:.24,view:-.12},"ai-internal-knowledge-assistant":{x:-8.15,z:.65,turn:.02,view:-.38},"gesture-smart-home":{x:7.4,z:-5,turn:.5,view:.82}},v={lighthouse:2.5,station:3.6,facility:.5,control:.5,tower:1.1};function x(e,t,r){let o=e/2,a=t/2;return[[-o+r,a],[o-r,a],[o,a-r],[o,-a+r],[o-r,-a],[-o+r,-a],[-o,-a+r],[-o,a-r]]}class g{origin;turn;position;normal;wall;size;meta;constructor(e,t){this.origin=e,this.turn=t,this.position=[],this.normal=[],this.wall=[],this.size=[],this.meta=[]}vertex(e,t,r,o,a,i,l){let n=Math.cos(this.turn),s=Math.sin(this.turn);this.position.push(e*n+r*s+this.origin[0],t+this.origin[1],-e*s+r*n+this.origin[2]),this.normal.push(o[0]*n+o[2]*s,o[1],-o[0]*s+o[2]*n),this.wall.push(...a),this.size.push(...i),this.meta.push(...l)}prism(e,t,r,o,a,i,l,n){let s=r-t;if(e.forEach((n,c)=>{let d=e[(c+1)%e.length],u=d[0]-n[0],m=d[1]-n[1],h=Math.hypot(u,m);if(h<1e-4)return;let f=[-m/h,0,u/h],p=[h,s],v=[o,l(c),a,i];for(let[e,o,a]of[[n,t,[0,0]],[d,t,[h,0]],[d,r,[h,s]],[n,t,[0,0]],[d,r,[h,s]],[n,r,[0,s]]])this.vertex(e[0],o,e[1],f,a,p,v)}),!n)return;let c=[o,-1,a,i];for(let t=1;t<e.length-1;t+=1)for(let o of[e[0],e[t],e[t+1]])this.vertex(o[0],r,o[1],[0,1,0],[0,0],[1,1],c)}build(){let e=new l.BufferGeometry,t=(t,r,o)=>e.setAttribute(t,new l.Float32BufferAttribute(r,o));return t("position",this.position,3),t("normal",this.normal,3),t("aWall",this.wall,2),t("aSize",this.size,2),t("aMeta",this.meta,4),e}}let y="#ffcf94",w="#ffb454",b="#6cc4ff",M=`
  vec3 skyColor(vec3 d) {
    float h = max(d.y, 0.0);
    vec3 zenith = vec3(0.0012, 0.0030, 0.0105);
    vec3 upper  = vec3(0.0035, 0.0120, 0.0340);
    vec3 low    = vec3(0.0130, 0.0480, 0.0860);
    vec3 col = mix(low, upper, smoothstep(0.0, 0.16, h));
    col = mix(col, zenith, smoothstep(0.10, 0.60, h));
    // Afterglow, low on the far shore behind the lighthouse.
    vec2 flat2 = normalize(d.xz + vec2(1e-5));
    float side = max(dot(flat2, normalize(vec2(-0.42, -0.91))), 0.0);
    col += vec3(0.95, 0.38, 0.10) * pow(side, 18.0) * exp(-h * 20.0) * 0.30;
    col += vec3(0.24, 0.10, 0.11) * pow(side, 6.0) * exp(-h * 10.0) * 0.10;
    return col;
  }
`,j=`
  float hash(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }
  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
      f.y
    );
  }
`,z=`
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
`;function k(e){return new l.ShaderMaterial({uniforms:{uTime:{value:0},uGlow:{value:new Float32Array(32)},uWarm:{value:new l.Color(y)},uGold:{value:new l.Color(w)},uBlue:{value:new l.Color(b)},uHaze:{value:new l.Color("#1c3a56")},uMirrored:{value:+!!e}},vertexShader:`
      attribute vec2 aWall;
      attribute vec2 aSize;
      attribute vec4 aMeta;
      uniform float uGlow[32];
      varying vec2 vWall;
      varying vec2 vSize;
      varying vec4 vMeta;
      varying vec3 vNormalW;
      varying vec3 vUpW;
      varying vec3 vWorld;
      varying float vGlow;
      void main() {
        vWall = aWall;
        vSize = aSize;
        vMeta = aMeta;
        vGlow = uGlow[int(aMeta.x + 0.5)];
        mat3 m = mat3(modelMatrix);
        vNormalW = m * normal;
        vUpW = m * vec3(0.0, 1.0, 0.0);
        vec4 world = modelMatrix * vec4(position, 1.0);
        vWorld = world.xyz;
        gl_Position = projectionMatrix * viewMatrix * world;
      }
    `,fragmentShader:`
      varying vec2 vWall;
      varying vec2 vSize;
      varying vec4 vMeta;
      varying vec3 vNormalW;
      varying vec3 vUpW;
      varying vec3 vWorld;
      varying float vGlow;
      uniform float uTime;
      uniform float uMirrored;
      uniform vec3 uWarm;
      uniform vec3 uGold;
      uniform vec3 uBlue;
      uniform vec3 uHaze;
      ${j}
      ${M}

      /** Colour of a room seen through a pane. */
      vec3 room(vec2 at, vec2 size, vec3 ray, vec2 id, vec3 light) {
        const float depth = 1.15;
        vec3 inv = 1.0 / max(abs(ray), vec3(1e-3));
        float tx = (ray.x > 0.0 ? size.x - at.x : at.x) * inv.x;
        float ty = (ray.y > 0.0 ? size.y - at.y : at.y) * inv.y;
        float tz = depth * inv.z;
        float t = min(tx, min(ty, tz));
        vec3 hit = vec3(at, 0.0) + ray * t;
        float deep = 1.0 - 0.45 * hit.z / depth;
        if (t == ty) {
          if (ray.y > 0.0) {
            // Ceiling, with a strip light.
            float strip = smoothstep(0.16, 0.05, abs(hit.x / size.x - 0.5));
            return light * (0.42 + 1.5 * strip) * deep;
          }
          return light * 0.20 * deep;
        }
        if (t == tz) {
          // Back wall, with shelves or desks as a darker lower part.
          float unit = floor(clamp(hit.x / size.x, 0.0, 0.999) * 5.0);
          float top = 0.22 + 0.36 * hash(id + unit * 1.7);
          float shade = hit.y / size.y < top ? 0.30 : 0.74;
          return light * shade * deep;
        }
        return light * 0.46 * deep;
      }

      void main() {
        vec3 n = normalize(vNormalW);
        vec3 toEye = normalize(cameraPosition - vWorld);
        float bays = floor(vMeta.y + 0.5);
        float storey = floor(vMeta.x + 0.5);
        vec3 trim = mix(uBlue, uGold, vMeta.z);

        vec3 mirrorDir = reflect(-toEye, n);
        mirrorDir.y = abs(mirrorDir.y);
        vec3 sky = skyColor(normalize(mirrorDir));
        float facing = clamp(dot(n, toEye), 0.0, 1.0);
        float fresnel = 0.05 + 0.75 * pow(1.0 - facing, 4.0);

        // Metal: cool light from above, afterglow from the far shore.
        float up = clamp(n.y, 0.0, 1.0);
        float glowSide = clamp(dot(n, normalize(vec3(-0.42, 0.1, -0.91))), 0.0, 1.0);
        float moon = clamp(dot(n, normalize(vec3(0.55, 0.55, 0.62))), 0.0, 1.0);
        vec3 metal = vec3(0.0060, 0.0095, 0.0150)
          + vec3(0.0150, 0.0260, 0.0420) * moon
          + vec3(0.0300, 0.0110, 0.0050) * glowSide
          + vec3(0.0060, 0.0110, 0.0190) * up
          + sky * 0.12;

        vec3 col = metal;

        if (bays < -1.5) {
          // The lit edge of a slab.
          col = trim * (0.25 + 1.5 * min(vGlow, 1.0) + 2.2 * max(vGlow - 1.0, 0.0));
        } else if (bays > -0.5) {
          // On a wall seen edge-on, antialiasing can sample far outside the
          // wall. Unclamped, that made one pixel endlessly bright and bloom
          // turned it into a flash.
          vec2 at = clamp(vWall, vec2(0.0), vSize);
          at.x += uMirrored * sin(vWorld.y * 11.0 + uTime * 1.7) * 0.022
                * clamp(-vWorld.y, 0.0, 2.0);

          bool lit = bays > 0.5;
          float edge = 0.11;
          float head = 0.13;
          float count = lit ? bays : max(1.0, floor(vSize.x / 1.1));
          float bayWidth = (vSize.x - edge * 2.0) / count;
          float x = at.x - edge;
          float bay = clamp(floor(x / bayWidth), 0.0, count - 1.0);
          float bx = x - bay * bayWidth;
          float pier = 0.055;
          float openW = bayWidth - pier * 2.0;
          float openH = vSize.y - head * 2.0;
          vec2 q = vec2(bx - pier, at.y - head);

          if (q.x > 0.0 && q.x < openW && q.y > 0.0 && q.y < openH
              && at.x > edge && at.x < vSize.x - edge) {
            float rows = max(1.0, floor(openH / 0.62 + 0.5));
            float cols = max(1.0, floor(openW / 0.34 + 0.5));
            vec2 roomSize = vec2(openW, openH / rows);
            float row = floor(q.y / roomSize.y);
            vec2 id = vec2(bay + storey * 7.0 + (lit ? 0.0 : 61.0), row);

            // Frames between panes. Width follows the pixel, so distant
            // windows do not shimmer.
            vec2 grid = vec2(q.x / (openW / cols), q.y / roomSize.y);
            vec2 px = fwidth(grid);
            vec2 g = abs(fract(grid - 0.5) - 0.5);
            vec2 w = vec2(0.045, 0.040);
            vec2 line = smoothstep(w + px, w, g) * clamp(w * 2.0 / max(px, 1e-4), 0.0, 1.0);
            float frame = max(line.x, line.y);

            vec3 t = normalize(cross(vUpW * (1.0 - 2.0 * uMirrored), n));
            vec3 look = -toEye;
            vec3 ray = vec3(dot(look, t), dot(look, vUpW), max(dot(look, -n), 0.05));
            vec2 local = vec2(q.x, q.y - row * roomSize.y);

            float seed = hash(id + 0.37);
            vec3 tone = mix(uWarm, uBlue, vMeta.w * 0.92);
            tone *= 0.72 + 0.5 * seed;
            float rest = lit ? 0.62 + 0.38 * seed : 0.0;
            float level = lit
              ? rest * min(vGlow, 1.0) + 1.15 * max(vGlow - 1.0, 0.0)
              : 0.035 + 0.05 * step(0.6, seed) * min(vGlow, 1.0)
                + 0.16 * max(vGlow - 1.0, 0.0);
            vec3 inside = room(local, roomSize, ray, id, tone) * level * 1.35;

            vec3 glass = inside * (1.0 - fresnel * 0.7) + sky * fresnel * 1.5;
            col = mix(glass, metal * 0.8, frame);
          }

          // A little of the slab light falls on the wall under it.
          float wash = exp(-(vSize.y - at.y) * 7.0);
          col += trim * wash * 0.10 * vGlow;
        }

        // Ground contact: darker near the quay.
        col *= mix(0.55, 1.0, smoothstep(0.1, 1.2, abs(vWorld.y)));

        if (uMirrored > 0.5) {
          col *= 0.85 * exp(min(vWorld.y, 0.0) * 0.13);
        }

        float haze = 1.0 - exp(-pow(length(cameraPosition - vWorld) * 0.0085, 2.0));
        col = clamp(mix(col, uHaze * 0.35, haze), 0.0, 8.0);

        gl_FragColor = vec4(col, 1.0);
        ${z}
      }
    `})}function W(e){return new l.ShaderMaterial({transparent:!0,depthWrite:!1,blending:l.AdditiveBlending,uniforms:{uColor:{value:new l.Color(e)},uPower:{value:1}},vertexShader:`
      varying vec2 vAt;
      void main() {
        vAt = position.xy * 2.0;
        vec4 centre = modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0);
        float scale = length(modelMatrix[0].xyz);
        centre.xy += position.xy * scale;
        gl_Position = projectionMatrix * centre;
      }
    `,fragmentShader:`
      varying vec2 vAt;
      uniform vec3 uColor;
      uniform float uPower;
      void main() {
        float d = length(vAt);
        float core = exp(-d * d * 26.0);
        float halo = pow(max(1.0 - d, 0.0), 2.6);
        gl_FragColor = vec4(uColor * (core * 1.4 + halo * 0.42) * uPower, 1.0);
        ${z}
      }
    `})}var S=e.i(11241),C=e.i(68877);let P=(0,e.i(56420).default)("chevron-down",[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]]),E="text-[#ffc987]";function G({harbour:e,current:r,position:o,storey:a,onVisit:i,onOverview:l,onStorey:n,onHoverStorey:s,onLeaveTo:c}){let d=r?(0,f.getProject)(r.id):null;return(0,t.jsxs)("div",{className:"pointer-events-none absolute inset-0 flex flex-col justify-end sm:block",children:[r&&d&&(0,t.jsxs)("section",{"aria-label":r.name,className:(0,u.cn)("harbour-panel pointer-events-auto overflow-y-auto overscroll-contain border-line-strong bg-background/88 backdrop-blur-xl","max-h-[46dvh] rounded-t-2xl border-t px-5 pt-5 pb-4","sm:absolute sm:top-24 sm:right-8 sm:bottom-28 sm:max-h-none sm:w-[23.5rem] sm:rounded-xl sm:border sm:p-6"),children:[(0,t.jsx)("p",{className:(0,u.cn)("text-small","client"===r.kind?E:"text-accent"),children:"client"===r.kind?"Client work":"Project"}),(0,t.jsx)("h3",{className:"mt-1 text-h3 text-foreground",children:r.name}),d.client&&(0,t.jsx)("p",{className:"mt-1 text-small text-muted-foreground",children:d.client}),(0,t.jsx)("p",{className:"mt-3 text-[0.9375rem] leading-relaxed text-foreground/85",children:d.summary}),(0,t.jsx)("dl",{className:"mt-5 grid grid-cols-3 gap-4 border-y border-line py-4",children:d.metrics.map(e=>(0,t.jsxs)("div",{className:"flex flex-col-reverse justify-end",children:[(0,t.jsx)("dt",{className:"mt-1 text-[0.8125rem] leading-snug text-muted-foreground",children:e.label}),(0,t.jsx)("dd",{className:(0,u.cn)("text-[1.25rem] leading-none whitespace-nowrap font-medium tabular-nums","client"===r.kind?E:"text-foreground"),children:e.value})]},e.label))}),(0,t.jsx)("p",{className:"mt-5 text-small text-muted-foreground",children:`${r.storeys.length} floors, one per layer of the system`}),(0,t.jsx)("ul",{className:"mt-2 flex flex-col-reverse",children:r.storeys.map(e=>{let r=a===e.id;return(0,t.jsxs)("li",{className:"border-t border-line last:border-t-0 first:border-b",children:[(0,t.jsxs)("button",{type:"button","aria-expanded":r,onClick:()=>n(r?null:e.id),onPointerEnter:()=>s(e.id),onPointerLeave:()=>s(null),className:"group flex w-full items-center gap-3 py-2.5 text-left",children:[(0,t.jsx)("span",{"aria-hidden":"true",className:(0,u.cn)("h-5 w-1 shrink-0 rounded-full transition-colors","ai"===e.kind?"bg-[#6cc4ff]":"bg-[#ffcf94]",r?"opacity-100":"opacity-45 group-hover:opacity-100")}),(0,t.jsx)("span",{className:"flex-1 text-[0.9375rem] text-foreground",children:e.label}),(0,t.jsx)("span",{className:"text-[0.8125rem] text-muted-foreground tabular-nums",children:e.modules.length}),(0,t.jsx)(P,{size:15,"aria-hidden":"true",className:(0,u.cn)("text-muted-foreground transition-transform",r&&"rotate-180")})]}),r&&(0,t.jsx)("ul",{className:"flex flex-col gap-3 pb-4 pl-4",children:e.modules.map(e=>(0,t.jsxs)("li",{children:[(0,t.jsx)("p",{className:"text-small text-foreground",children:e.label}),(0,t.jsx)("p",{className:"mt-0.5 text-[0.8125rem] leading-relaxed text-muted-foreground",children:e.source})]},e.label))})]},e.id)})}),r.deployedOn.length>0&&(0,t.jsx)("p",{className:"mt-4 text-[0.8125rem] text-muted-foreground",children:`Runs on ${r.deployedOn.join(", ")}`}),(0,t.jsxs)("div",{className:"mt-5 flex flex-wrap items-center gap-x-5 gap-y-3",children:[(0,t.jsx)("button",{type:"button",onClick:()=>c(r.id),className:"inline-flex h-10 items-center rounded-md bg-accent px-4 text-small font-medium text-accent-foreground transition-colors hover:bg-foreground",children:"Read the full case"}),d.links.slice(0,1).map(e=>(0,t.jsxs)("a",{href:e.href,target:"_blank",rel:"noopener noreferrer",className:"text-small text-accent underline-offset-4 hover:underline",children:[e.label," ",(0,t.jsx)("span",{"aria-hidden":"true",children:"↗"})]},e.href))]})]},r.id),(0,t.jsxs)("nav",{"aria-label":"Harbor tour",className:(0,u.cn)("pointer-events-auto flex items-center gap-1 border-line-strong bg-background/88 backdrop-blur-xl","w-full border-t px-3 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))]","sm:absolute sm:bottom-8 sm:left-1/2 sm:w-auto sm:-translate-x-1/2 sm:rounded-xl sm:border sm:p-1.5"),children:[(0,t.jsx)(A,{label:"Previous building",onClick:()=>i(-1===o?e.buildings.length-1:o-1),children:(0,t.jsx)(S.ArrowLeft,{size:16,"aria-hidden":"true"})}),(0,t.jsxs)("ul",{className:"flex flex-1 snap-x items-center gap-1 overflow-x-auto [scrollbar-width:none]",children:[(0,t.jsx)("li",{className:"snap-start",children:(0,t.jsx)(N,{active:!r,onClick:l,children:"Overview"})}),e.buildings.map((e,o)=>(0,t.jsx)("li",{className:"snap-start",children:(0,t.jsx)(N,{active:r?.id===e.id,gold:"client"===e.kind,onClick:()=>i(o),children:e.shortName})},e.id))]}),(0,t.jsx)(A,{label:"Next building",onClick:()=>i(o+1),children:(0,t.jsx)(C.ArrowRight,{size:16,"aria-hidden":"true"})})]})]})}function N({active:e,gold:r=!1,onClick:o,children:a}){return(0,t.jsxs)("button",{type:"button","aria-current":e?"true":void 0,onClick:o,ref:t=>{e&&t?.scrollIntoView({block:"nearest",inline:"center"})},className:(0,u.cn)("flex h-10 items-center gap-2 rounded-lg px-3 text-small whitespace-nowrap transition-colors",e?"bg-foreground/12 text-foreground":"text-muted-foreground hover:text-foreground"),children:[r&&(0,t.jsx)("span",{"aria-hidden":"true",className:"h-1.5 w-1.5 rounded-full bg-[#ffb454]"}),a]})}function A({label:e,onClick:r,children:o}){return(0,t.jsx)("button",{type:"button","aria-label":e,onClick:r,className:"flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-foreground/8 hover:text-foreground",children:o})}function T(e,t,r,o){return t+(e-t)*Math.exp(-r*o)}function B(e){let t=e<.85;return{azimuth:.3,polar:t?1.44:1.465,radius:t?34/e:Math.max(31,25+12/e),x:.4*!t,y:t?5.2:4.9,z:0,shiftX:0,shiftY:.03*!!t}}function R({harbour:e,goal:t,hold:o,labels:n,lampLabels:s,still:c,onReady:d}){let u=(0,i.useThree)(e=>e.camera),m=(0,i.useThree)(e=>e.size),h=(0,i.useThree)(e=>e.invalidate),f=(0,r.useRef)(null),p=(0,r.useRef)(0),v=(0,r.useRef)(0),x=(0,r.useMemo)(()=>e.buildings.map(e=>new l.Vector3(e.origin[0],e.crown+.35,e.origin[2])),[e]),g=(0,r.useMemo)(()=>e.lamps.map(e=>new l.Vector3(...e.position)),[e]);return(0,r.useEffect)(()=>{p.current=0,o.current.azimuth=0,o.current.polar=0,o.current.zoom=1,h()},[t,o,h]),(0,r.useEffect)(()=>h(),[m,h]),(0,a.useFrame)((e,r)=>{let a,i,y,w,b,M=Math.min(r,.1),j=m.width/Math.max(m.height,1),z=t?(a=j<.85,i=t.crown,y=Math.tan(34*Math.PI/360),w=(t.footprint+1.2)/(2*y*j*(a?.86:.46)),{azimuth:t.view,polar:1.43,radius:Math.max((i+.6)/(2*y*(a?.37:.76)),w,9),x:t.origin[0],y:.5*i,z:t.origin[2],shiftX:.15*!a,shiftY:a?.25:.01}):B(j);f.current||(f.current=c?{...z}:{...b=B(j),azimuth:-.75,polar:1.16,radius:1.75*b.radius,y:1});let k=f.current,W=o.current;W.idle+=M,p.current=Math.min(1,p.current+M/1.1);let S=c?1e3:2.6*p.current*p.current+.12;k.azimuth=T(k.azimuth,z.azimuth,S,M),k.polar=T(k.polar,z.polar,S,M),k.radius=T(k.radius,z.radius,S,M),k.x=T(k.x,z.x,S,M),k.y=T(k.y,z.y,S,M),k.z=T(k.z,z.z,S,M),k.shiftX=T(k.shiftX,z.shiftX,S,M),k.shiftY=T(k.shiftY,z.shiftY,S,M);let C=c?0:Math.sin(.16*W.idle)*(t?.09:.15)*Math.min(1,W.idle/4),P=k.azimuth+W.azimuth+C,E=l.MathUtils.clamp(k.polar+W.polar,.5,1.53),G=l.MathUtils.clamp(k.radius*W.zoom,7,115.2);u.position.set(k.x+G*Math.sin(E)*Math.sin(P),Math.max(k.y+G*Math.cos(E),.7),k.z+G*Math.sin(E)*Math.cos(P)),u.lookAt(k.x,k.y,k.z),u.setViewOffset(m.width,m.height,k.shiftX*m.width,k.shiftY*m.height,m.width,m.height),u.updateMatrixWorld();let N=new l.Vector3,A=(e,t,r)=>{t.forEach((t,o)=>{let a=e[o];if(!a)return;N.copy(t).project(u);let i=(N.x+1)/2*m.width,l=(1-N.y)/2*m.height;a.style.transform=`translate3d(${i.toFixed(1)}px, ${l.toFixed(1)}px, 0) ${r}`,a.style.visibility=N.z>1?"hidden":"visible"})};A(n.current,x,"translate(-50%, -100%)"),function(e,t){let r=[];for(let o of e.filter(e=>null!==e).map(e=>{let r=/translate3d\(([-\d.]+)px, ([-\d.]+)px/.exec(e.style.transform),o=r?Number(r[1]):0,a=e.offsetWidth/2+4,i=l.MathUtils.clamp(o,a+4,Math.max(t-a-4,a+4));return{node:e,anchor:o,x:i,y:r?Number(r[2]):0,half:a}}).sort((e,t)=>t.y-e.y)){let e=o.y-16,t=!0;for(;t;)for(let a of(t=!1,r))o.x+o.half<a.left||o.x-o.half>a.right||Math.abs(a.top-e)>=38||(e=a.top-38,t=!0);r.push({left:o.x-o.half,right:o.x+o.half,top:e}),o.node.style.setProperty("--lean",`${Math.round(o.x-o.anchor)}px`),o.node.style.setProperty("--stem",`${Math.round(o.y-e)}px`)}}(n.current,m.width),A(s.current,g,"translate(-50%, -170%)"),v.current+=1,2===v.current&&d?.(),v.current<3&&h()}),null}function F({stage:e}){let o=(0,r.useMemo)(()=>new l.ShaderMaterial({side:l.BackSide,depthWrite:!1,uniforms:{uTime:{value:0}},vertexShader:`
      varying vec3 vDir;
      void main() {
        vDir = position;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      varying vec3 vDir;
      uniform float uTime;
      ${j}
      ${M}
      void main() {
        vec3 d = normalize(vDir);
        vec3 col = skyColor(d);
        // Below the horizon is what the water is laid over: deep, not sky.
        col = mix(vec3(0.0008, 0.0035, 0.0075), col, smoothstep(-0.015, 0.0, d.y));
        // Stars: one possible star per cell, most cells empty.
        vec2 sph = vec2(atan(d.x, d.z) * 42.0, asin(clamp(d.y, -1.0, 1.0)) * 60.0);
        vec2 cell = floor(sph);
        float pick = hash(cell);
        vec2 off = vec2(hash(cell + 3.1), hash(cell + 7.7)) * 0.7 + 0.15;
        float dist = length(fract(sph) - off);
        float star = smoothstep(0.075, 0.0, dist) * step(0.86, pick);
        float twinkle = 0.72 + 0.28 * sin(uTime * (0.6 + pick * 1.4) + pick * 40.0);
        col += vec3(0.75, 0.85, 1.0) * star * twinkle * smoothstep(0.06, 0.4, d.y)
             * (0.25 + 0.75 * hash(cell + 11.0));
        gl_FragColor = vec4(col, 1.0);
        ${z}
        // A little noise, so the slow gradient does not show as bands.
        gl_FragColor.rgb += (hash(gl_FragCoord.xy * 0.713) - 0.5) / 160.0 * (gl_FragColor.rgb + 0.15);
      }
    `}),[]),i=(0,r.useMemo)(()=>new l.ShaderMaterial({transparent:!0,depthWrite:!1,uniforms:{uTime:{value:0},uRadius:{value:11.4},uLantern:{value:0},uGold:{value:new l.Color(w)},uBlue:{value:new l.Color(b)}},vertexShader:`
      varying vec3 vWorld;
      void main() {
        vec4 world = modelMatrix * vec4(position, 1.0);
        vWorld = world.xyz;
        gl_Position = projectionMatrix * viewMatrix * world;
      }
    `,fragmentShader:`
      varying vec3 vWorld;
      uniform float uTime;
      uniform float uRadius;
      uniform vec3 uBlue;
      ${j}
      ${M}
      float swell(vec2 p) {
        float a = noise(p * vec2(0.8, 2.1) + vec2(uTime * 0.26, uTime * 0.17));
        float b = noise(p * vec2(2.3, 5.2) - vec2(uTime * 0.38, uTime * 0.14));
        return a * 0.6 + b * 0.4;
      }
      void main() {
        float r = length(vWorld.xz);
        if (r < uRadius - 0.05) discard;
        vec3 toEye = cameraPosition - vWorld;
        float dist = length(toEye);
        toEye /= dist;

        float calm = exp(-dist * 0.018);
        vec2 p = vWorld.xz;
        float e = 0.12;
        float h0 = swell(p);
        vec2 slope = vec2(swell(p + vec2(e, 0.0)) - h0, swell(p + vec2(0.0, e)) - h0) / e;
        vec3 n = normalize(vec3(-slope.x * 0.16 * calm, 1.0, -slope.y * 0.16 * calm));

        float facing = clamp(dot(n, toEye), 0.0, 1.0);
        float fresnel = 0.03 + 0.97 * pow(1.0 - facing, 4.0);
        vec3 bounce = reflect(-toEye, n);
        bounce.y = abs(bounce.y);
        vec3 col = vec3(0.0008, 0.0040, 0.0085);
        col += skyColor(normalize(bounce)) * fresnel * 0.95;

        // Light spilling off the edge of the quay.
        float shore = exp(-(r - uRadius) * 1.1);
        col += uBlue * shore * 0.10 * (0.6 + 0.8 * h0);

        // How much of the mirrored harbour shows through.
        float see = clamp(0.10 + 1.05 * pow(1.0 - toEye.y, 3.0), 0.0, 0.78);
        see *= 0.55 + 0.75 * smoothstep(0.30, 0.62, h0);
        see *= smoothstep(34.0, 16.0, r);
        float alpha = 1.0 - clamp(see, 0.0, 0.86);

        gl_FragColor = vec4(col, alpha);
        ${z}
      }
    `}),[]),n=(0,r.useMemo)(()=>new l.ShaderMaterial({vertexShader:`
      varying vec3 vWorld;
      void main() {
        vec4 world = modelMatrix * instanceMatrix * vec4(position, 1.0);
        vWorld = world.xyz;
        gl_Position = projectionMatrix * viewMatrix * world;
      }
    `,fragmentShader:`
      varying vec3 vWorld;
      ${M}
      void main() {
        vec3 dir = normalize(vWorld - cameraPosition);
        vec3 haze = skyColor(normalize(vec3(dir.x, 0.02, dir.z)));
        float height = clamp(abs(vWorld.y) / 7.0, 0.0, 1.0);
        vec3 col = mix(haze * 0.55, vec3(0.0020, 0.0050, 0.0100), 0.45 + 0.5 * height);
        gl_FragColor = vec4(col, 1.0);
        ${z}
      }
    `}),[]),s=(0,r.useRef)(null);return(0,r.useEffect)(()=>{let e=s.current;if(!e)return;let t=7,r=()=>(t=16807*t%0x7fffffff)/0x7fffffff,o=new l.Matrix4,a=new l.Quaternion,i=new l.Vector3(0,1,0);for(let t=0;t<260;t+=1){let n=Math.PI*(.42+1.24*r()),s=88+30*r(),c=.5+.5*Math.sin(9*n)*Math.sin(4*n+1),d=(.7+2.6*r()*r()+3.2*c*r())*2;a.setFromAxisAngle(i,n),o.compose(new l.Vector3(Math.sin(n)*s,0,Math.cos(n)*s),a,new l.Vector3(1.2+3.6*r(),d,3)),e.setMatrixAt(t,o)}e.instanceMatrix.needsUpdate=!0,e.computeBoundingSphere()},[]),(0,a.useFrame)(()=>{o.uniforms.uTime.value=e.current.time,i.uniforms.uTime.value=e.current.time}),(0,t.jsxs)("group",{children:[(0,t.jsx)("mesh",{material:o,renderOrder:-10,raycast:()=>null,children:(0,t.jsx)("sphereGeometry",{args:[220,32,20]})}),(0,t.jsx)("instancedMesh",{ref:s,args:[void 0,void 0,260],material:n,raycast:()=>null,children:(0,t.jsx)("boxGeometry",{})}),(0,t.jsx)("mesh",{material:i,"rotation-x":-Math.PI/2,renderOrder:1,raycast:()=>null,children:(0,t.jsx)("circleGeometry",{args:[200,64]})})]})}function O({harbour:e,stage:o,litStages:n}){let s=(0,r.useMemo)(()=>{var t;return t=e.buildings.map(e=>({x:e.origin[0],z:e.origin[2],reach:e.footprint,gold:"client"===e.kind})),new l.ShaderMaterial({transparent:!0,uniforms:{uRadius:{value:11.4},uSites:{value:t.map(e=>new l.Vector4(e.x,e.z,e.reach,+!!e.gold))},uAwake:{value:new Float32Array(t.length)},uGold:{value:new l.Color(w)},uBlue:{value:new l.Color(b)},uWarm:{value:new l.Color(y)},uTime:{value:0}},vertexShader:`
      varying vec3 vWorld;
      void main() {
        vec4 world = modelMatrix * vec4(position, 1.0);
        vWorld = world.xyz;
        gl_Position = projectionMatrix * viewMatrix * world;
      }
    `,fragmentShader:`
      #define SITES ${t.length}
      varying vec3 vWorld;
      uniform float uRadius;
      uniform float uTime;
      uniform vec4 uSites[SITES];
      uniform float uAwake[SITES];
      uniform vec3 uGold;
      uniform vec3 uBlue;
      uniform vec3 uWarm;
      ${j}
      ${M}
      float segment(vec2 p, vec2 a, vec2 b, out float along) {
        vec2 ab = b - a;
        along = clamp(dot(p - a, ab) / dot(ab, ab), 0.0, 1.0);
        return length(p - a - ab * along);
      }
      void main() {
        vec2 p = vWorld.xz;
        float r = length(p);
        vec3 toEye = normalize(cameraPosition - vWorld);
        float px = fwidth(r);

        // Paving.
        vec2 tile = p * 0.9;
        vec2 tpx = fwidth(tile);
        vec2 g = abs(fract(tile) - 0.5);
        float joint = 1.0 - smoothstep(0.0, 0.02 + max(tpx.x, tpx.y), 0.5 - max(g.x, g.y));
        float tone = 0.8 + 0.4 * hash(floor(tile));
        vec3 col = vec3(0.010, 0.016, 0.026) * tone * (1.0 - 0.35 * joint);

        vec3 bounce = reflect(-toEye, vec3(0.0, 1.0, 0.0));
        float fresnel = pow(1.0 - toEye.y, 4.0);
        col += skyColor(bounce) * (0.10 + 0.55 * fresnel);

        // Light from each building, and the lit line that leads to it.
        for (int i = 0; i < SITES; i++) {
          vec4 site = uSites[i];
          float awake = uAwake[i];
          vec3 hue = mix(uBlue, uGold, site.w);
          float d = length(p - site.xy);
          float pool = exp(-pow(max(d - site.z * 0.5, 0.0) * 0.62, 1.3));
          col += mix(uWarm, hue, 0.35) * pool * 0.085 * awake * tone;

          if (i > 0) {
            float along;
            vec2 from = uSites[0].xy + vec2(0.0, 0.2);
            float line = segment(p, from, site.xy, along);
            float w = 0.028;
            float ink = 1.0 - smoothstep(w, w + px * 1.4, line);
            float run = 0.55 + 0.45 * sin(along * 26.0 - uTime * 2.4);
            col += hue * ink * (0.10 + 0.75 * max(awake - 1.0, 0.0) * run);
          }
        }

        // Rim lights.
        float rim = 1.0 - smoothstep(0.035, 0.035 + px * 1.5, abs(r - uRadius + 0.32));
        col += uBlue * rim * 0.42;

        // Leave some of the mirrored buildings showing in the polish.
        float alpha = mix(0.97, 0.80, clamp(fresnel * 1.6, 0.0, 1.0));
        gl_FragColor = vec4(col, alpha);
        ${z}
      }
    `})},[e]),c=(0,r.useRef)(null),d=(0,r.useRef)(null),u=(0,i.useThree)(e=>e.invalidate);return(0,r.useEffect)(()=>{let t=new l.Matrix4;e.lamps.forEach((e,r)=>{t.makeTranslation(...e.position),c.current?.setMatrixAt(r,t),t.makeTranslation(e.position[0],(e.position[1]+.2)/2,e.position[2]),d.current?.setMatrixAt(r,t)}),c.current&&(c.current.instanceMatrix.needsUpdate=!0),d.current&&(d.current.instanceMatrix.needsUpdate=!0)},[e]),(0,r.useEffect)(()=>{let t=c.current;if(!t)return;let r=new l.Color(b).multiplyScalar(2.4),o=new l.Color("#4a6478");e.lamps.forEach((e,a)=>t.setColorAt(a,n.has(e.id)?r:o)),t.instanceColor&&(t.instanceColor.needsUpdate=!0),u()},[e,n,u]),(0,a.useFrame)(()=>{s.uniforms.uTime.value=o.current.time,s.uniforms.uAwake.value=o.current.awake}),(0,t.jsxs)("group",{children:[(0,t.jsx)("mesh",{material:s,"rotation-x":-Math.PI/2,"position-y":.2,renderOrder:2,raycast:()=>null,children:(0,t.jsx)("circleGeometry",{args:[11.4,96]})}),(0,t.jsxs)("mesh",{"position-y":.1,raycast:()=>null,children:[(0,t.jsx)("cylinderGeometry",{args:[11.4,11.4,.2,96,1,!0]}),(0,t.jsx)("meshBasicMaterial",{color:"#0b1520"})]}),(0,t.jsxs)("mesh",{"position-y":.124,raycast:()=>null,children:[(0,t.jsx)("cylinderGeometry",{args:[11.42,11.42,.035,96,1,!0]}),(0,t.jsx)("meshBasicMaterial",{color:b})]}),(0,t.jsxs)("instancedMesh",{ref:d,args:[void 0,void 0,e.lamps.length],raycast:()=>null,children:[(0,t.jsx)("cylinderGeometry",{args:[.018,.026,.62,6]}),(0,t.jsx)("meshBasicMaterial",{color:"#2b3f52"})]}),(0,t.jsxs)("instancedMesh",{ref:c,args:[void 0,void 0,e.lamps.length],raycast:()=>null,children:[(0,t.jsx)("sphereGeometry",{args:[.085,12,10]}),(0,t.jsx)("meshBasicMaterial",{})]})]})}function $({building:e,order:o,stage:i}){let n=(0,r.useMemo)(()=>new l.ShaderMaterial({transparent:!0,depthWrite:!1,side:l.DoubleSide,blending:l.AdditiveBlending,uniforms:{uColor:{value:new l.Color("#ffe2b0")},uPower:{value:0}},vertexShader:`
      varying float vAlong;
      varying vec3 vNormalW;
      varying vec3 vWorld;
      void main() {
        vAlong = uv.y;
        vNormalW = normalize(mat3(modelMatrix) * normal);
        vec4 world = modelMatrix * vec4(position, 1.0);
        vWorld = world.xyz;
        gl_Position = projectionMatrix * viewMatrix * world;
      }
    `,fragmentShader:`
      varying float vAlong;
      varying vec3 vNormalW;
      varying vec3 vWorld;
      uniform vec3 uColor;
      uniform float uPower;
      void main() {
        vec3 toEye = cameraPosition - vWorld;
        float away = length(toEye);
        float soft = pow(abs(dot(normalize(vNormalW), toEye / away)), 2.2);
        float along = clamp(vAlong, 0.0, 1.0);
        float fade = pow(along, 3.0) + 0.10 * along;
        // When the beam sweeps past the camera it is all around it, and would
        // white out the view. It thins to nothing before it gets that close.
        fade *= smoothstep(9.0, 26.0, away);
        gl_FragColor = vec4(uColor * soft * fade * uPower * 0.20, 1.0);
        ${z}
      }
    `}),[]),s=(0,r.useMemo)(()=>W("#ffd9a0"),[]),c=(0,r.useRef)(null),d=(0,r.useRef)(null),u=(0,r.useMemo)(()=>{let e=new l.ConeGeometry(2.5,36,40,1,!0);return e.translate(0,-18,0),e.rotateX(-Math.PI/2),e},[]);(0,a.useFrame)(({camera:t})=>{let{time:r,awake:a}=i.current,l=Math.min(a[o],1.35),u=1.05+.24*r,m=Math.abs(Math.cos(u-Math.atan2(t.position.x-e.origin[0],t.position.z-e.origin[2])));n.uniforms.uPower.value=l*(1-.8*Math.pow(m,6)),s.uniforms.uPower.value=l,d.current?.color.setRGB(3.4*l+.1,2.3*l+.08,1.2*l+.06),c.current&&(c.current.rotation.y=u)});let m=e.roof;return(0,t.jsxs)("group",{position:[e.origin[0],m,e.origin[2]],children:[(0,t.jsxs)("mesh",{"position-y":.1,raycast:()=>null,children:[(0,t.jsx)("cylinderGeometry",{args:[1.08,.86,.2,24]}),(0,t.jsx)("meshBasicMaterial",{color:"#141f2c"})]}),(0,t.jsxs)("mesh",{"position-y":.5,"rotation-x":Math.PI/2,raycast:()=>null,children:[(0,t.jsx)("torusGeometry",{args:[1.04,.018,6,40]}),(0,t.jsx)("meshBasicMaterial",{color:w})]}),(0,t.jsxs)("mesh",{"position-y":.95,raycast:()=>null,children:[(0,t.jsx)("cylinderGeometry",{args:[.42,.42,1.1,16]}),(0,t.jsx)("meshBasicMaterial",{ref:d,color:"#000"})]}),Array.from({length:8},(e,r)=>{let o=r/8*Math.PI*2;return(0,t.jsxs)("mesh",{position:[.66*Math.sin(o),.86,.66*Math.cos(o)],raycast:()=>null,children:[(0,t.jsx)("cylinderGeometry",{args:[.028,.028,1.35,5]}),(0,t.jsx)("meshBasicMaterial",{color:"#101925"})]},r)}),(0,t.jsxs)("mesh",{"position-y":1.74,raycast:()=>null,children:[(0,t.jsx)("coneGeometry",{args:[.92,.55,24]}),(0,t.jsx)("meshBasicMaterial",{color:"#16222f"})]}),(0,t.jsxs)("mesh",{"position-y":1.5,"rotation-x":Math.PI/2,raycast:()=>null,children:[(0,t.jsx)("torusGeometry",{args:[.8,.022,6,40]}),(0,t.jsx)("meshBasicMaterial",{color:w})]}),(0,t.jsxs)("mesh",{"position-y":2.3,raycast:()=>null,children:[(0,t.jsx)("cylinderGeometry",{args:[.012,.03,.75,6]}),(0,t.jsx)("meshBasicMaterial",{color:"#31475a"})]}),(0,t.jsx)("mesh",{material:s,"position-y":.95,scale:7.5,renderOrder:6,raycast:()=>null,children:(0,t.jsx)("planeGeometry",{})}),(0,t.jsxs)("group",{ref:c,"position-y":.95,children:[(0,t.jsx)("mesh",{geometry:u,material:n,"rotation-x":.035,renderOrder:5,raycast:()=>null}),(0,t.jsx)("mesh",{geometry:u,material:n,rotation:[.035,Math.PI,0,"YXZ"],renderOrder:5,raycast:()=>null})]})]})}function I({building:e,order:o,stage:i}){let n=(0,r.useMemo)(()=>new l.ShaderMaterial({transparent:!0,depthWrite:!1,side:l.DoubleSide,blending:l.AdditiveBlending,uniforms:{uColor:{value:new l.Color(w)},uTime:{value:0},uPower:{value:0}},vertexShader:`
      varying vec2 vAt;
      void main() {
        vAt = position.xy * 2.0;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      varying vec2 vAt;
      uniform vec3 uColor;
      uniform float uTime;
      uniform float uPower;
      void main() {
        float d = length(vAt);
        float sum = 0.0;
        for (int i = 0; i < 3; i++) {
          float at = fract(uTime * 0.22 + float(i) / 3.0);
          sum += smoothstep(0.035, 0.0, abs(d - at)) * (1.0 - at) * smoothstep(0.0, 0.12, at);
        }
        gl_FragColor = vec4(uColor * sum * uPower * 0.55, 1.0);
        ${z}
      }
    `}),[]),s=(0,r.useMemo)(()=>W(w),[]);return(0,a.useFrame)(()=>{let{time:e,awake:t}=i.current;n.uniforms.uTime.value=e,n.uniforms.uPower.value=t[o],s.uniforms.uPower.value=t[o]*(.75+.25*Math.sin(2.6*e))}),(0,t.jsxs)("group",{position:[e.origin[0],e.roof,e.origin[2]],"rotation-y":e.turn,children:[[-1,1].map(e=>(0,t.jsxs)("mesh",{position:[.17*e,1.55,0],"rotation-z":.055*e,raycast:()=>null,children:[(0,t.jsx)("cylinderGeometry",{args:[.02,.035,3.1,6]}),(0,t.jsx)("meshBasicMaterial",{color:"#3a5064"})]},e)),[.5,1.1,1.7,2.3].map(e=>(0,t.jsxs)("mesh",{"position-y":e,"rotation-z":Math.PI/2,raycast:()=>null,children:[(0,t.jsx)("cylinderGeometry",{args:[.013,.013,.42-.1*e,5]}),(0,t.jsx)("meshBasicMaterial",{color:"#3a5064"})]},e)),(0,t.jsxs)("mesh",{"position-y":3.2,raycast:()=>null,children:[(0,t.jsx)("sphereGeometry",{args:[.09,12,10]}),(0,t.jsx)("meshBasicMaterial",{color:new l.Color(3,1.7,.6)})]}),(0,t.jsx)("mesh",{material:s,"position-y":3.2,scale:2.8,renderOrder:6,raycast:()=>null,children:(0,t.jsx)("planeGeometry",{})}),(0,t.jsx)("mesh",{material:n,"position-y":3.2,"rotation-x":-Math.PI/2+.12,scale:7,renderOrder:5,raycast:()=>null,children:(0,t.jsx)("planeGeometry",{})})]})}function _({building:e}){let r=e.crown-e.roof;return(0,t.jsxs)("group",{position:[e.origin[0],e.roof,e.origin[2]],"rotation-y":e.turn,children:[(0,t.jsxs)("mesh",{position:[-.35,r/2,0],raycast:()=>null,children:[(0,t.jsx)("cylinderGeometry",{args:[.012,.024,r,6]}),(0,t.jsx)("meshBasicMaterial",{color:"#3a5064"})]}),(0,t.jsxs)("mesh",{position:[-.35,r,0],raycast:()=>null,children:[(0,t.jsx)("sphereGeometry",{args:[.045,10,8]}),(0,t.jsx)("meshBasicMaterial",{color:new l.Color(.8,1.7,2.6)})]}),(0,t.jsxs)("mesh",{position:[.3,.13,0],raycast:()=>null,children:[(0,t.jsx)("boxGeometry",{args:[.7,.26,.7]}),(0,t.jsx)("meshBasicMaterial",{color:"#152231"})]})]})}function L({harbour:e,stage:o,onHover:i,onOpen:l}){let n=(0,r.useMemo)(()=>k(!1),[]),s=(0,r.useMemo)(()=>k(!0),[]),c=(0,r.useMemo)(()=>e.buildings.map(e=>{let t,r,o;return t=new g(e.origin,e.turn),r=+("client"===e.kind),o=e.storeys[0],t.prism(x(o.width+.7,o.depth+.7,o.chamfer+.2),.1,o.base,o.index,r,0,()=>-1,!0),e.storeys.forEach((o,a)=>{let i=+("ai"===o.kind);t.prism(x(o.width,o.depth,o.chamfer),o.base,o.top,o.index,r,i,e=>0===e||4===e?o.modules.length:0,!1);let l=e.storeys[a+1],n=Math.max(o.width,l?.width??0)+.16,s=Math.max(o.depth,l?.depth??0)+.16,c=Math.max(o.chamfer,.12);t.prism(x(n,s,c),o.top,o.top+.045000000000000005,o.index,r,i,()=>-2,!1),t.prism(x(n,s,c),o.top+.045000000000000005,o.top+.1,o.index,r,i,()=>-1,!0)}),t.build()}),[e]);return(0,a.useFrame)(()=>{for(let e of[n,s])e.uniforms.uTime.value=o.current.time,e.uniforms.uGlow.value=o.current.glow}),(0,t.jsx)("group",{children:e.buildings.map((e,r)=>(0,t.jsxs)("group",{children:[(0,t.jsx)("mesh",{geometry:c[r],material:n,raycast:()=>null}),(0,t.jsx)("mesh",{geometry:c[r],material:s,"scale-y":-1,renderOrder:-1,raycast:()=>null}),"lighthouse"===e.form?(0,t.jsx)($,{building:e,order:r,stage:o}):"station"===e.form?(0,t.jsx)(I,{building:e,order:r,stage:o}):(0,t.jsx)(_,{building:e}),e.storeys.map(r=>(0,t.jsxs)("mesh",{position:[e.origin[0],(r.base+r.top)/2,e.origin[2]],"rotation-y":e.turn,onPointerOver:t=>{t.stopPropagation(),i({building:e.id,storey:r.id})},onPointerOut:()=>i(null),onClick:t=>{t.stopPropagation(),t.delta>8||l({building:e.id,storey:r.id})},children:[(0,t.jsx)("boxGeometry",{args:[r.width+.2,r.top-r.base+.12,r.depth+.2]}),(0,t.jsx)("meshBasicMaterial",{colorWrite:!1,depthWrite:!1})]},r.id)),(0,t.jsxs)("mesh",{position:[e.origin[0],(e.roof+e.crown)/2,e.origin[2]],"rotation-y":e.turn,onPointerOver:t=>{t.stopPropagation(),i({building:e.id,storey:null})},onPointerOut:()=>i(null),onClick:t=>{t.stopPropagation(),t.delta>8||l({building:e.id,storey:null})},children:[(0,t.jsx)("boxGeometry",{args:[1.7,e.crown-e.roof,1.7]}),(0,t.jsx)("meshBasicMaterial",{colorWrite:!1,depthWrite:!1})]})]},e.id))})}function U({harbour:e,stage:t,focus:o,hover:l,still:n}){let s=(0,i.useThree)(e=>e.invalidate),c=(0,r.useRef)(0);return(0,r.useEffect)(()=>{let{glowGoal:r,awakeGoal:a}=t.current;e.buildings.forEach((e,t)=>{let i=o?.building===e.id,n=l?.building===e.id;for(let s of(a[t]=i?1.5:o?.62:n?1.35:1,e.storeys)){let e=i&&o.storey===s.id,t=n&&l.storey===s.id,a=1;i?a=o.storey?e?1.75:.62:1.22:o&&(a=.5),t&&(a=Math.max(a,1.5)),r[s.index]=a}}),s()},[o,l,e,t,s]),(0,a.useFrame)((r,o)=>{let a=Math.min(o,.1),i=t.current;c.current+=a,n||(i.time+=a);let l=!1,d=(e,t,r,o)=>{let i=n||c.current>o?r:0;e[t]=n?i:T(e[t],i,5.5,a),Math.abs(e[t]-i)>.004&&(l=!0)};e.buildings.forEach((e,t)=>{let r=.5+.22*t;e.storeys.forEach((e,t)=>d(i.glow,e.index,i.glowGoal[e.index],r+.13*t)),d(i.awake,t,i.awakeGoal[t],r+.13*e.storeys.length)}),n&&l&&s()},-2),null}function q(){let{gl:e,scene:t,camera:o,size:u,viewport:m}=(0,i.useThree)(),h=(0,r.useMemo)(()=>{let r=new l.WebGLRenderTarget(1,1,{type:l.HalfFloatType,samples:4}),a=new n.EffectComposer(e,r);return a.addPass(new c.RenderPass(t,o)),a.addPass(new d.UnrealBloomPass(new l.Vector2(256,256),.3,.45,.85)),a.addPass(new s.OutputPass),a},[e,t,o]);return(0,r.useEffect)(()=>{h.setPixelRatio(m.dpr),h.setSize(u.width,u.height)},[h,u,m.dpr]),(0,r.useEffect)(()=>()=>h.dispose(),[h]),(0,a.useFrame)(()=>h.render(),1),null}function D({quality:e,onSlow:t}){let o=(0,i.useThree)(e=>e.setDpr),l=(0,r.useRef)({frames:0,seconds:0,lowered:!1});return(0,a.useFrame)((r,a)=>{let i=l.current;if(a>.5||(i.frames+=1,i.seconds+=a,i.seconds<2.5))return;let n=i.seconds/i.frames;i.frames=0,i.seconds=0,!(n<1/34)&&("high"===e?t():i.lowered||(i.lowered=!0,o(1)))}),null}function V(){let e=new URLSearchParams(window.location.search).get("harbour");if("high"===e||"low"===e)return{quality:e,pinned:!0};let t=window.matchMedia("(pointer: coarse)").matches,r=600>Math.min(window.innerWidth,window.innerHeight);return{quality:t||r?"low":"high",pinned:!1}}e.s(["default",0,function({onReady:e,onLost:a,onLeaveTo:i,onVisiting:n}){let s=(0,r.useMemo)(()=>{let e;return e=0,{buildings:m.cityOrder.map(t=>{let r=m.architectures[t],o=p[t],a=.34,i=r.layers.map((t,o)=>{let i=function(e,t,r){switch(e){case"lighthouse":{let e=4.1-.52*t;return{width:e,depth:e,height:2.05-.16*t,chamfer:e*Math.min(.08+.075*t,.292)}}case"station":return{width:5-.62*t,depth:3.3-.4*t,height:1.12,chamfer:.34};case"facility":return{width:1.9+.42*r,depth:2.7,height:1,chamfer:.16};case"control":return{width:1.7+.34*r,depth:3,height:.85,chamfer:.16};case"tower":return{width:1.35+.24*r,depth:1.85,height:1.2,chamfer:.2}}}(r.form,o,t.modules.length),l=a,n=l+i.height;return a=n+.1,{index:e++,id:t.id,label:t.label,kind:t.kind,modules:t.modules,stages:t.stages,base:l,top:n,width:i.width,depth:i.depth,chamfer:i.chamfer}});return{id:t,name:f.projectNames[t],shortName:f.projectShortNames[t],kind:(0,f.getProject)(t).kind,form:r.form,origin:[o.x,0,o.z],turn:o.turn,view:o.view,storeys:i,roof:a,crown:a+v[r.form],footprint:Math.max(...i.map(e=>e.width)),deployedOn:m.deployments[t]}}),lamps:h.pipeline.stages.map((e,t)=>{let r=-.95+1.9*t/(h.pipeline.stages.length-1);return{id:e.id,label:e.label,position:[10.65*Math.sin(r+.3),.2+.62,10.65*Math.cos(r+.3)]}}),storeyCount:e}},[]),[c]=(0,r.useState)(V),[d,x]=(0,r.useState)(c.quality),[g]=(0,r.useState)(()=>window.matchMedia("(prefers-reduced-motion: reduce)").matches),[y,w]=(0,r.useState)(null),[b,M]=(0,r.useState)(null),j=(0,r.useRef)({time:0,glow:new Float32Array(32),glowGoal:new Float32Array(32).fill(1),awake:new Float32Array(s.buildings.length),awakeGoal:new Float32Array(s.buildings.length).fill(1)}),z=(0,r.useRef)({azimuth:0,polar:0,zoom:1,idle:0}),k=(0,r.useRef)([]),W=(0,r.useRef)([]),S=(0,r.useRef)(()=>{}),C=(0,r.useRef)(!0);(0,r.useEffect)(()=>(C.current=!0,()=>{C.current=!1}),[]);let P=s.buildings.findIndex(e=>e.id===y?.building),E=-1===P?null:s.buildings[P],N=null!==E;(0,r.useEffect)(()=>n(N),[N,n]);let A=(0,r.useMemo)(()=>E?new Set((y?.storey?E.storeys.filter(e=>e.id===y.storey):E.storeys).flatMap(e=>e.stages)):new Set,[E,y]),T=(0,r.useCallback)(e=>{let t=s.buildings.length;w({building:s.buildings[(e+t)%t].id,storey:null})},[s]),B=(0,r.useRef)(new Map),$=(0,r.useCallback)(()=>{z.current.idle=0,S.current()},[]),I=(0,r.useCallback)(e=>{z.current.zoom=l.MathUtils.clamp(z.current.zoom*e,.42,1.7),$()},[$]),_=(0,r.useCallback)(e=>{B.current.set(e.pointerId,{x:e.clientX,y:e.clientY})},[]);return(0,r.useEffect)(()=>{let e=B.current,t=t=>{let r=e.get(t.pointerId);if(!r)return;let o=[...e].filter(([e])=>e!==t.pointerId);if(o.length>0){let e=o[0][1],a=Math.hypot(r.x-e.x,r.y-e.y),i=Math.hypot(t.clientX-e.x,t.clientY-e.y);a>0&&i>0&&I(a/i)}else z.current.azimuth-=(t.clientX-r.x)*.0052,z.current.polar=l.MathUtils.clamp(z.current.polar-(t.clientY-r.y)*.0034,-.9,.14),$();e.set(t.pointerId,{x:t.clientX,y:t.clientY})},r=t=>e.delete(t.pointerId);return window.addEventListener("pointermove",t),window.addEventListener("pointerup",r),window.addEventListener("pointercancel",r),()=>{window.removeEventListener("pointermove",t),window.removeEventListener("pointerup",r),window.removeEventListener("pointercancel",r)}},[$,I]),(0,r.useEffect)(()=>{let e=e=>{if("Escape"===e.key&&y){e.preventDefault(),e.stopPropagation(),w(null);return}let t=z.current;if("ArrowLeft"===e.key)t.azimuth+=.09;else if("ArrowRight"===e.key)t.azimuth-=.09;else if("ArrowUp"===e.key)t.polar=Math.max(-.9,t.polar-.05);else{if("ArrowDown"!==e.key)return;t.polar=Math.min(.14,t.polar+.05)}e.preventDefault(),$()};return window.addEventListener("keydown",e,!0),()=>window.removeEventListener("keydown",e,!0)},[y,$]),(0,t.jsxs)("div",{className:"absolute inset-0",children:[(0,t.jsx)("div",{className:(0,u.cn)("absolute inset-0 touch-none",b?"cursor-pointer":"cursor-grab"),onPointerDown:_,onWheel:e=>I(Math.exp(.0011*e.deltaY)),children:(0,t.jsxs)(o.Canvas,{"aria-hidden":"true",camera:{fov:34,near:.5,far:420},dpr:"high"===d?[1,1.75]:[1,1.5],frameloop:g?"demand":"always",gl:{antialias:"low"===d,powerPreference:"high"===d?"high-performance":"default",toneMapping:l.ACESFilmicToneMapping,toneMappingExposure:1.18},onCreated:({gl:e,invalidate:t})=>{S.current=t,e.domElement.addEventListener("webglcontextlost",()=>{C.current&&a?.()})},onPointerMissed:()=>M(null),children:[(0,t.jsx)(U,{harbour:s,stage:j,focus:y,hover:b,still:g}),(0,t.jsx)(R,{harbour:s,goal:E,hold:z,labels:k,lampLabels:W,still:g,onReady:e}),(0,t.jsx)(F,{stage:j}),(0,t.jsx)(O,{harbour:s,stage:j,litStages:A}),(0,t.jsx)(L,{harbour:s,stage:j,onHover:M,onOpen:w}),"high"===d&&(0,t.jsx)(q,{}),!c.pinned&&!g&&(0,t.jsx)(D,{quality:d,onSlow:()=>x("low")})]})}),(0,t.jsxs)("div",{"aria-hidden":"true",className:"pointer-events-none absolute inset-0 overflow-hidden",children:[s.buildings.map((e,r)=>(0,t.jsxs)("button",{type:"button",tabIndex:-1,ref:e=>{k.current[r]=e},onClick:()=>w({building:e.id,storey:null}),onPointerEnter:()=>M({building:e.id,storey:null}),onPointerLeave:()=>M(null),style:{visibility:"hidden"},className:(0,u.cn)("absolute top-0 left-0 flex flex-col items-center transition-opacity duration-300",y?"pointer-events-none opacity-0":"pointer-events-auto opacity-100"),children:[(0,t.jsx)("span",{className:(0,u.cn)("translate-x-[var(--lean,0)] rounded-md border bg-background/75 px-2.5 py-1 text-small whitespace-nowrap backdrop-blur-sm max-sm:px-2 max-sm:text-[12px]","client"===e.kind?"border-[#ffb454]/50 text-[#ffd9a6]":"border-line-strong text-foreground"),children:e.shortName}),(0,t.jsx)("span",{className:(0,u.cn)("h-[var(--stem,1rem)] w-px","client"===e.kind?"bg-[#ffb454]/60":"bg-foreground/30")})]},e.id)),s.lamps.map((e,r)=>(0,t.jsx)("span",{ref:e=>{W.current[r]=e},style:{visibility:"hidden"},className:(0,u.cn)("absolute top-0 left-0 text-[11px] whitespace-nowrap text-[#a9dcff] transition-opacity duration-300 max-sm:hidden",A.has(e.id)?"opacity-100":"opacity-0"),children:e.label},e.id))]}),(0,t.jsx)(G,{harbour:s,current:E,position:P,storey:y?.storey??null,onVisit:T,onOverview:()=>w(null),onStorey:e=>E&&w({building:E.id,storey:e}),onHoverStorey:e=>M(E&&e?{building:E.id,storey:e}:null),onLeaveTo:i})]})}],9565)},60143,e=>{e.n(e.i(9565))}]);