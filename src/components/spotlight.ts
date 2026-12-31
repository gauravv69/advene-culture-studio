// The smoky spotlight, in plain WebGL (no library). Lamp position, angle and brightness are live.
const frag = `
precision highp float;
uniform vec2 res, lamp; uniform float time, ang, on;
float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<4;i++){v+=a*noise(p);p=p*2.03+17.;a*=.53;}return v;}
void main(){
 float asp=res.x/res.y, s=min(1.,asp);
 vec2 p=vec2((gl_FragCoord.x-.5*res.x)/res.y, 1.-gl_FragCoord.y/res.y);
 vec2 dir=vec2(sin(ang),cos(ang)), side=vec2(cos(ang),-sin(ang)), d=p-lamp;
 float along=dot(d,dir), across=dot(d,side), len=(.845-lamp.y)/cos(ang);
 float t=clamp(along/len,0.,1.);
 float beam=smoothstep(1.2,.55,abs(across)/(mix(.105,.43,t)*s))*smoothstep(-.02,.012,along)*smoothstep(.9,.7,p.y);
 vec2 q=vec2(across*5.,along*4.-time*.07);
 float smoke=fbm(q+2.2*vec2(fbm(q+time*.04),fbm(q+5.2-time*.03)));
 float light=on*beam*mix(.9,.12,pow(t,.7))*(.2+1.7*smoke*smoke);
 float e=length(vec2(across/(.11*s),along/(.0258*s)));
 light+=on*(smoothstep(1.03,.95,e)*(1.-.15*fbm(p*60.))+.22*exp(-2.5*max(e-1.,0.)));
 vec2 pool=vec2(lamp.x+(.845-lamp.y)*tan(ang),.845);
 float f=length((p-pool)/vec2(.45*s*(1.+abs(ang)*.5),.075));
 float grain=fbm(p*vec2(70.,230.));
 light+=on*(smoothstep(1.12,.6,f)*(.7+.3*grain)+smoothstep(.75,.8,p.y)*.07*grain);
 light+=(hash(gl_FragCoord.xy+fract(time))-.5)*.02*on;
 gl_FragColor=vec4(vec3(light),1.);
}`

export function spotlight(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext('webgl', { antialias: false, depth: false })
  if (!gl) return { resize: () => { }, draw: () => { } }
  const prog = gl.createProgram()!
  for (const [type, src] of [[gl.VERTEX_SHADER, 'attribute vec2 v;void main(){gl_Position=vec4(v,0.,1.);}'], [gl.FRAGMENT_SHADER, frag]] as const) {
    const sh = gl.createShader(type)!
    gl.shaderSource(sh, src); gl.compileShader(sh); gl.attachShader(prog, sh)
  }
  gl.linkProgram(prog); gl.useProgram(prog)
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
  gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0)
  const u = (n: string) => gl.getUniformLocation(prog, n)
  const [res, lamp, time, ang, on] = ['res', 'lamp', 'time', 'ang', 'on'].map(u)
  return {
    resize() {
      // smoke is soft, so a lower resolution looks the same and runs much faster (especially on mobile)
      const scale = innerWidth < 700 ? 0.4 : 0.65
      canvas.width = Math.round(innerWidth * scale); canvas.height = Math.round(innerHeight * scale)
      gl.viewport(0, 0, canvas.width, canvas.height)
    },
    draw(t: number, x: number, y: number, angle: number, level: number) {
      gl.uniform2f(res, canvas.width, canvas.height); gl.uniform2f(lamp, x, y)
      gl.uniform1f(time, t); gl.uniform1f(ang, angle); gl.uniform1f(on, level)
      gl.drawArrays(gl.TRIANGLES, 0, 3)
    },
  }
}
