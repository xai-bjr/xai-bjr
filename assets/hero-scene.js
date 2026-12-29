(() => {
  "use strict";
  const canvas = document.getElementById("hero-scene");
  const system = document.getElementById("orbital-system");
  if (!canvas || !system) return;

  const vertexSource = [
    "attribute vec2 a_position;",
    "varying vec2 v_uv;",
    "void main(){ v_uv=a_position*0.5+0.5; gl_Position=vec4(a_position,0.0,1.0); }"
  ].join("\n");

  const fragmentSource = [
    "precision highp float;",
    "varying vec2 v_uv;",
    "uniform vec2 u_resolution;",
    "uniform vec2 u_mouse;",
    "uniform float u_time;",
    "float hash31(vec3 p){ p=fract(p*0.1031); p+=dot(p,p.yzx+33.33); return fract((p.x+p.y)*p.z); }",
    "float noise3(vec3 p){",
    " vec3 i=floor(p),f=fract(p); f=f*f*(3.0-2.0*f);",
    " float a=hash31(i),b=hash31(i+vec3(1,0,0)),c=hash31(i+vec3(0,1,0)),d=hash31(i+vec3(1,1,0));",
    " float e=hash31(i+vec3(0,0,1)),f1=hash31(i+vec3(1,0,1)),g=hash31(i+vec3(0,1,1)),h=hash31(i+vec3(1,1,1));",
    " return mix(mix(mix(a,b,f.x),mix(c,d,f.x),f.y),mix(mix(e,f1,f.x),mix(g,h,f.x),f.y),f.z);",
    "}",
    "mat3 rotateY(float a){ float c=cos(a),s=sin(a); return mat3(c,0.0,-s,0.0,1.0,0.0,s,0.0,c); }",
    "void main(){",
    " vec2 p=(gl_FragCoord.xy-0.5*u_resolution)/min(u_resolution.x,u_resolution.y);",
    " vec3 ro=vec3(u_mouse.x*0.12,u_mouse.y*0.10,3.25),rd=normalize(vec3(p*1.66,-1.95));",
    " float radius=0.88,b=dot(ro,rd),c=dot(ro,ro)-radius*radius,h=b*b-c;",
    " if(h<0.0){gl_FragColor=vec4(0.0);return;}",
    " float t=-b-sqrt(h); if(t<0.0){gl_FragColor=vec4(0.0);return;}",
    " vec3 pos=ro+rd*t,n=normalize(pos),q=rotateY(u_time*0.11+u_mouse.x*0.28)*n;",
    " float broad=noise3(q*5.0+vec3(0.0,u_time*0.018,0.0));",
    " float fine=noise3(q*26.0)*0.45+noise3(q*58.0)*0.18;",
    " float contour=sin(q.y*24.0+broad*3.7+sin(q.x*8.0)*0.9);",
    " float contourLine=1.0-smoothstep(0.0,0.16,abs(contour));",
    " float longitude=abs(sin(atan(q.z,q.x)*20.0+broad*0.6));",
    " float latitude=abs(sin(asin(clamp(q.y,-1.0,1.0))*28.0));",
    " float gridLine=1.0-smoothstep(0.0,0.055,min(longitude,latitude));",
    " vec3 graphite=vec3(0.045,0.047,0.041),bronze=vec3(0.31,0.245,0.15),champagne=vec3(0.82,0.69,0.45),pale=vec3(0.98,0.88,0.68);",
    " float mineral=smoothstep(0.16,0.88,broad+contour*0.09);",
    " vec3 base=mix(graphite,bronze,mineral*0.76);",
    " base=mix(base,champagne,contourLine*(0.06+broad*0.13));",
    " base+=champagne*gridLine*0.09+(fine-0.30)*0.055;",
    " vec3 lightDir=normalize(vec3(-0.52+u_mouse.x*0.24,0.73+u_mouse.y*0.18,0.86));",
    " vec3 viewDir=normalize(ro-pos),halfDir=normalize(lightDir+viewDir);",
    " float diffuse=max(dot(n,lightDir),0.0),spec=pow(max(dot(n,halfDir),0.0),54.0);",
    " float broadSpec=pow(max(dot(n,halfDir),0.0),8.0),fresnel=pow(1.0-max(dot(n,viewDir),0.0),3.3);",
    " vec3 color=base*(0.20+0.78*diffuse);",
    " color+=pale*spec*1.2+champagne*broadSpec*0.15;",
    " color+=mix(vec3(0.20,0.15,0.08),vec3(0.88,0.66,0.36),fresnel)*fresnel*0.72;",
    " color+=pale*contourLine*0.025;",
    " float terminator=smoothstep(-0.42,0.48,dot(n,lightDir)); color*=mix(0.36,1.0,terminator);",
    " float edge=smoothstep(0.0,0.012,radius-length(pos));",
    " gl_FragColor=vec4(color,smoothstep(0.0,0.045,edge)*0.985);",
    "}"
  ].join("\n");

  const gl=canvas.getContext("webgl",{alpha:true,antialias:true,depth:false,stencil:false,premultipliedAlpha:false,powerPreference:"high-performance"});
  if(!gl){canvas.hidden=true;system.classList.add("scene-fallback");return;}

  const compile=(type,source)=>{
    const shader=gl.createShader(type);
    gl.shaderSource(shader,source);
    gl.compileShader(shader);
    if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS)){
      const message=gl.getShaderInfoLog(shader);
      gl.deleteShader(shader);
      throw new Error(message||"Shader compilation failed");
    }
    return shader;
  };

  let program;
  try{
    const vertex=compile(gl.VERTEX_SHADER,vertexSource);
    const fragment=compile(gl.FRAGMENT_SHADER,fragmentSource);
    program=gl.createProgram();
    gl.attachShader(program,vertex);
    gl.attachShader(program,fragment);
    gl.linkProgram(program);
    gl.deleteShader(vertex);
    gl.deleteShader(fragment);
    if(!gl.getProgramParameter(program,gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(program)||"Shader link failed");
  }catch(error){
    console.warn("TechValorPK WebGL scene fell back to CSS artwork:",error);
    canvas.hidden=true;
    system.classList.add("scene-fallback");
    return;
  }

  const buffer=gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER,buffer);
  gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]),gl.STATIC_DRAW);
  gl.useProgram(program);
  const position=gl.getAttribLocation(program,"a_position");
  gl.enableVertexAttribArray(position);
  gl.vertexAttribPointer(position,2,gl.FLOAT,false,0,0);

  const resolutionLocation=gl.getUniformLocation(program,"u_resolution");
  const mouseLocation=gl.getUniformLocation(program,"u_mouse");
  const timeLocation=gl.getUniformLocation(program,"u_time");
  const reducedMotion=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const pointerFine=window.matchMedia("(pointer: fine)").matches;

  let pointer=[0,0],frame=0,visible=true,width=0,height=0;
  const start=performance.now();

  const resize=()=>{
    const rect=canvas.getBoundingClientRect();
    const ratio=Math.min(window.devicePixelRatio||1,1.65);
    width=Math.max(1,Math.round(rect.width*ratio));
    height=Math.max(1,Math.round(rect.height*ratio));
    if(canvas.width!==width||canvas.height!==height){
      canvas.width=width;canvas.height=height;
      gl.viewport(0,0,width,height);
      gl.uniform2f(resolutionLocation,width,height);
    }
  };

  const render=now=>{
    if(!visible||document.hidden){frame=0;return;}
    resize();
    gl.clearColor(0,0,0,0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniform2f(mouseLocation,pointer[0],pointer[1]);
    gl.uniform1f(timeLocation,reducedMotion?0:(now-start)/1000);
    gl.drawArrays(gl.TRIANGLES,0,6);
    if(!reducedMotion) frame=requestAnimationFrame(render);
  };

  const observer=new IntersectionObserver(entries=>{
    visible=entries.some(entry=>entry.isIntersecting);
    if(visible&&!frame) frame=requestAnimationFrame(render);
  },{threshold:0.01});
  observer.observe(canvas);

  if(pointerFine){
    const stage=canvas.closest(".hero-stage");
    stage.addEventListener("pointermove",event=>{
      const rect=stage.getBoundingClientRect();
      pointer=[((event.clientX-rect.left)/rect.width-0.5)*2,(0.5-(event.clientY-rect.top)/rect.height)*2];
    },{passive:true});
    stage.addEventListener("pointerleave",()=>{pointer=[0,0];},{passive:true});
  }

  window.addEventListener("resize",resize,{passive:true});
  document.addEventListener("visibilitychange",()=>{
    if(!document.hidden&&visible&&!frame) frame=requestAnimationFrame(render);
    if(document.hidden&&frame){cancelAnimationFrame(frame);frame=0;}
  });
  system.classList.add("webgl-ready");
  resize();
  frame=requestAnimationFrame(render);
})();