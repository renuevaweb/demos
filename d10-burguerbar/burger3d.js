import * as THREE from '../assets/js/three.min.js';
const D=document,B=D.body,R=matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),ss=(a,b,v)=>{const t=clamp((v-a)/(b-a));return t*t*(3-2*t)},eo=t=>1-Math.pow(1-t,3);
const stage=D.getElementById('stage'),host=D.getElementById('bwrap'),big=D.getElementById('big');
// ---------- texturas procedurales ----------
function tex(w,h,fn){const c=D.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');fn(g,w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;t.wrapS=t.wrapT=THREE.RepeatWrapping;return t}
const rnd=(()=>{let s=7;return()=>(s=(s*16807)%2147483647)/2147483647})();
function speck(g,w,h,n,cols,rmin,rmax){for(let i=0;i<n;i++){g.fillStyle=cols[(rnd()*cols.length)|0];g.globalAlpha=.25+rnd()*.6;g.beginPath();g.ellipse(rnd()*w,rnd()*h,rmin+rnd()*(rmax-rmin),rmin+rnd()*(rmax-rmin)*.7,rnd()*3,0,7);g.fill()}g.globalAlpha=1}
const bunTex=tex(512,512,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#8a4a14');gr.addColorStop(.35,'#b8661c');gr.addColorStop(.75,'#d99a45');gr.addColorStop(1,'#e8c07a');g.fillStyle=gr;g.fillRect(0,0,w,h);speck(g,w,h,900,['#6e3a0e','#c97a2a','#f0b560'],1,6)});
const crumbTex=tex(512,512,(g,w,h)=>{g.fillStyle='#f1d9a6';g.fillRect(0,0,w,h);speck(g,w,h,2600,['#e3c387','#fff0cf','#d6ad6b','#caa060'],1,4);g.globalAlpha=.25;const gr=g.createRadialGradient(w/2,h/2,w*.3,w/2,h/2,w*.5);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(1,'#b97a2e');g.fillStyle=gr;g.fillRect(0,0,w,h)});
const pattyTex=tex(512,512,(g,w,h)=>{g.fillStyle='#3b2114';g.fillRect(0,0,w,h);speck(g,w,h,5000,['#24120a','#5a3420','#7a4a2c','#1a0c06','#8f5a35'],1,5);speck(g,w,h,300,['#110804'],3,10)});
const cheeseTex=tex(256,256,(g,w,h)=>{g.fillStyle='#f6b62b';g.fillRect(0,0,w,h);speck(g,w,h,200,['#f9c955','#eea51d'],4,16)});
const tomTex=tex(512,512,(g,w,h)=>{const c=w/2;g.fillStyle='#c8240f';g.fillRect(0,0,w,h);const gr=g.createRadialGradient(c,c,0,c,c,c);gr.addColorStop(0,'#f0614a');gr.addColorStop(.7,'#d8321b');gr.addColorStop(.95,'#a3170a');g.fillStyle=gr;g.beginPath();g.arc(c,c,c,0,7);g.fill();
  for(let i=0;i<5;i++){const a=i/5*6.283;g.fillStyle='rgba(255,170,120,.55)';g.beginPath();g.ellipse(c+Math.cos(a)*c*.45,c+Math.sin(a)*c*.45,c*.22,c*.13,a,0,7);g.fill();for(let k=0;k<7;k++){g.fillStyle='#f7e3a0';g.beginPath();g.ellipse(c+Math.cos(a+(k-3)*.06)*c*(.38+k*.02),c+Math.sin(a+(k-3)*.06)*c*(.38+k*.02),4,2.4,a,0,7);g.fill()}}
  g.strokeStyle='rgba(255,140,110,.6)';g.lineWidth=8;for(let i=0;i<5;i++){const a=i/5*6.283+.63;g.beginPath();g.moveTo(c,c);g.lineTo(c+Math.cos(a)*c*.9,c+Math.sin(a)*c*.9);g.stroke()}});
const lettTex=tex(256,256,(g,w,h)=>{g.fillStyle='#5fae2e';g.fillRect(0,0,w,h);speck(g,w,h,600,['#86cf47','#3f8a1c','#a7e06a'],2,9);g.strokeStyle='rgba(220,255,170,.5)';g.lineWidth=2;for(let i=0;i<40;i++){g.beginPath();g.moveTo(rnd()*w,0);g.lineTo(rnd()*w,h);g.stroke()}});
// ---------- escena ----------
const renderer=new THREE.WebGLRenderer({antialias:true,alpha:true,powerPreference:'high-performance'});
renderer.setPixelRatio(Math.min(2,devicePixelRatio||1));renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.15;renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
host.appendChild(renderer.domElement);renderer.domElement.setAttribute('role','img');renderer.domElement.setAttribute('aria-label','Hamburguesa en 3D que se monta capa a capa y gira');
const scene=new THREE.Scene();const cam=new THREE.PerspectiveCamera(30,1,.1,200);
scene.add(new THREE.HemisphereLight(0xfff2d8,0x1a2a14,1.1));
const key=new THREE.DirectionalLight(0xfff0d0,3.2);key.position.set(8,16,10);key.castShadow=true;key.shadow.mapSize.set(1024,1024);key.shadow.camera.left=-12;key.shadow.camera.right=12;key.shadow.camera.top=12;key.shadow.camera.bottom=-12;key.shadow.radius=6;key.shadow.bias=-.0008;scene.add(key);
const rim=new THREE.DirectionalLight(0xffc860,2.2);rim.position.set(-10,6,-8);scene.add(rim);
const fill=new THREE.DirectionalLight(0xb8d0ff,.6);fill.position.set(-6,2,10);scene.add(fill);
const ground=new THREE.Mesh(new THREE.CircleGeometry(16,64),new THREE.ShadowMaterial({opacity:.45}));ground.rotation.x=-Math.PI/2;ground.receiveShadow=true;scene.add(ground);
const burger=new THREE.Group();scene.add(burger);
const M=(o)=>new THREE.MeshStandardMaterial(o);
function cast(m){m.castShadow=true;m.receiveShadow=true;return m}
// pan (perfil de torno)
function bunGeom(r,h,dome){const pts=[];const n=24;for(let i=0;i<=n;i++){const t=i/n;let x,y;if(dome){const a=t*Math.PI/2;x=r*Math.cos(a)*(1-.04*Math.sin(t*Math.PI));y=h*Math.sin(a)*(1-.15*(1-t))+.0;}else{const a=t*Math.PI/2;x=r*(.86+.14*Math.sin(a));y=-h*(1-Math.sin(a))*.55-h*.45*(1-t)+h*.0;}pts.push(new THREE.Vector2(Math.max(.001,x),y))}
  if(!dome)pts.reverse();return new THREE.LatheGeometry(pts,72)}
function makeBottom(){const g=new THREE.Group();const side=cast(new THREE.Mesh(new THREE.LatheGeometry([new THREE.Vector2(.01,-1.5),new THREE.Vector2(4.6,-1.5),new THREE.Vector2(5.05,-1.25),new THREE.Vector2(5.25,-.7),new THREE.Vector2(5.2,0)],72),M({map:bunTex,roughness:.62})));g.add(side);
  const top=cast(new THREE.Mesh(new THREE.CircleGeometry(5.2,72),M({map:crumbTex,roughness:.95})));top.rotation.x=-Math.PI/2;top.position.y=.01;g.add(top);g.userData.h=1.5;return g}
function makeTop(){const g=new THREE.Group();const pts=[];for(let i=0;i<=28;i++){const a=i/28*Math.PI/2;pts.push(new THREE.Vector2(Math.max(.001,5.35*Math.cos(a)),3.3*Math.sin(a)+(i===0?0:.0)))}pts.unshift(new THREE.Vector2(5.1,-.15));
  const dome=cast(new THREE.Mesh(new THREE.LatheGeometry(pts.reverse().reverse(),72),M({map:bunTex,roughness:.38,metalness:0})));g.add(dome);
  const under=cast(new THREE.Mesh(new THREE.CircleGeometry(5.1,72),M({map:crumbTex,roughness:.95})));under.rotation.x=Math.PI/2;under.position.y=-.14;g.add(under);
  const seedG=new THREE.SphereGeometry(.13,8,6);seedG.scale(1,.45,1.9);const seeds=new THREE.InstancedMesh(seedG,M({color:0xfff1cf,roughness:.5}),120);const o=new THREE.Object3D();
  for(let i=0;i<120;i++){const a=rnd()*6.283,t=Math.acos(1-rnd()*.62);const x=Math.sin(t)*Math.cos(a)*5.35,z=Math.sin(t)*Math.sin(a)*5.35,y=Math.cos(t)*3.3;o.position.set(x*1.005,y*1.01,z*1.005);o.lookAt(x*2,y*2,z*2);o.rotateX(Math.PI/2);o.rotateZ(rnd()*3);o.updateMatrix();seeds.setMatrixAt(i,o.matrix)}
  seeds.castShadow=true;g.add(seeds);g.userData.h=3.3;return g}
function makePatty(){const geo=new THREE.CylinderGeometry(5.3,5.4,1.05,96,3);const p=geo.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i);const a=Math.atan2(z,x),r=Math.hypot(x,z);const n=Math.sin(a*7)*.12+Math.sin(a*13+1)*.08+Math.sin(a*23)*.05;
    if(r>.5){const k=(r+n*(r/5.3))/r;p.setX(i,x*k);p.setZ(i,z*k)}p.setY(i,y+(Math.sin(x*1.7)*Math.cos(z*1.3))*.06)}geo.computeVertexNormals();
  const m=cast(new THREE.Mesh(geo,M({map:pattyTex,roughness:.82,bumpMap:pattyTex,bumpScale:2})));const g=new THREE.Group();m.position.y=.52;g.add(m);g.userData.h=1.05;return g}
function makeCheese(){const geo=new THREE.BoxGeometry(10.6,.14,10.6,40,1,40);geo.rotateY(.35);const g=new THREE.Group();const m=cast(new THREE.Mesh(geo,M({map:cheeseTex,roughness:.35,emissive:0x4a2a00,emissiveIntensity:.15})));m.position.y=.07;g.add(m);g.userData.h=.14;
  g.userData.base=geo.attributes.position.array.slice();g.userData.mesh=m;return g}
function melt(g,k){const m=g.userData.mesh,b=g.userData.base,p=m.geometry.attributes.position;for(let i=0;i<p.count;i++){const x=b[i*3],y=b[i*3+1],z=b[i*3+2];const r=Math.hypot(x,z);const over=Math.max(0,r-4.9);p.setY(i,y-Math.min(1.3,over*over*.13+over*.12)*k)}p.needsUpdate=true;m.geometry.computeVertexNormals()}
function makeLettuce(r){const geo=new THREE.CircleGeometry(r,96,0,6.283);const p=geo.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i);const rr=Math.hypot(x,y),a=Math.atan2(y,x);const edge=Math.max(0,rr-r*.6)/(r*.4);
    p.setZ(i,(Math.sin(a*14)*.35+Math.sin(a*31+2)*.18)*edge*edge+Math.sin(x*.9+y*.7)*.08)}geo.rotateX(-Math.PI/2);geo.computeVertexNormals();
  const m=cast(new THREE.Mesh(geo,M({map:lettTex,roughness:.55,side:THREE.DoubleSide})));const g=new THREE.Group();m.position.y=.12;g.add(m);g.userData.h=.3;return g}
function makeTomato(){const g=new THREE.Group();[[-1.6,.4],[1.7,-.5]].forEach(([x,z],i)=>{const c=cast(new THREE.Mesh(new THREE.CylinderGeometry(2.7,2.7,.38,48),[M({color:0xb8200c,roughness:.4}),M({map:tomTex,roughness:.3}),M({map:tomTex,roughness:.3})]));c.position.set(x,.19+i*.02,z);c.rotation.y=i*1.2;g.add(c)});g.userData.h=.38;return g}
function makeOnion(){const g=new THREE.Group();[[-1.8,-1.2,1.9],[1.2,1.3,2.2],[2.1,-1.5,1.4]].forEach(([x,z,r])=>{const t=cast(new THREE.Mesh(new THREE.TorusGeometry(r,.17,10,48),M({color:0xb04a8c,roughness:.35,emissive:0x2a0016,emissiveIntensity:.2})));t.rotation.x=Math.PI/2;t.position.set(x,.17,z);g.add(t);
    const t2=new THREE.Mesh(new THREE.TorusGeometry(r-.2,.08,8,48),M({color:0xf3e6f2,roughness:.4}));t2.rotation.x=Math.PI/2;t2.position.set(x,.2,z);g.add(t2)});g.userData.h=.34;return g}
function makeSauce(col,r){const geo=new THREE.CircleGeometry(r,64);const p=geo.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),a=Math.atan2(y,x),rr=Math.hypot(x,y);const k=1+.16*Math.sin(a*5)+.1*Math.sin(a*9+1);p.setX(i,x*k);p.setY(i,y*k)}geo.rotateX(-Math.PI/2);
  const m=new THREE.Mesh(geo,M({color:col,roughness:.15}));m.position.y=.04;m.receiveShadow=true;const g=new THREE.Group();g.add(m);g.userData.h=.06;return g}
// capas de abajo arriba (nombre para el marcador, objeto, hundimiento en la de abajo)
const LAYERS=[['Pan',makeBottom(),0],['Lechuga',makeLettuce(5.7),.05],['Carne smash',makePatty(),.05],['Queso',makeCheese(),.0],['Carne smash',makePatty(),.02],['Queso',makeCheese(),.0],['Salsa D10',makeSauce(0xe85d1a,3.6),.0],['Tomate',makeTomato(),.0],['Cebolla',makeOnion(),.06],['Lechuga',makeLettuce(5.4),.05],['Pan de arriba',makeTop(),.1]];
let y=1.5;const targets=[];LAYERS.forEach(([n,g,sink],i)=>{if(i===0){g.position.y=1.5;targets.push(1.5);burger.add(g);return}y=y-sink;targets.push(y);g.position.y=y;y+=g.userData.h;burger.add(g)});
// la ultima capa (pan de arriba) se apoya un poco
const TOTAL=y+3.3;
LAYERS.forEach(([n,g],i)=>{if(i===0){g.userData.h=0}});
// ---------- tamaño ----------
function layout(){const w=stage.clientWidth,h=stage.clientHeight,mob=w<860;const W=mob?w:Math.min(w*.62,h*1.05),H=mob?h*.74:h;host.style.width=W+'px';host.style.height=H+'px';host.style.top=(mob?h*.08:0)+'px';renderer.setSize(W,H,false);renderer.domElement.style.width=W+'px';renderer.domElement.style.height=H+'px';cam.aspect=W/H;cam.updateProjectionMatrix();
  big.style.fontSize='100px';big.style.fontSize=Math.min(h*.78,(w-(mob?20:60))/big.firstChild.offsetWidth*100)+'px'}
// ---------- animacion ----------
const hero=D.querySelector('.hero'),minEl=D.getElementById('min'),nowEl=D.getElementById('now'),hint=D.getElementById('hint'),flash=D.getElementById('flash');
let cs=0,lastName='',spin=0,prevT=performance.now(),doneAt=-1,mx=0,tmx=0,drag=0;
addEventListener('pointermove',e=>{tmx=e.clientX/innerWidth-.5},{passive:true});
function render(now){const dt=Math.min(.05,(now-prevT)/1000);prevT=now;
  const r=hero.getBoundingClientRect(),p=clamp(-r.top/(r.height-innerHeight));const target=R?1:clamp((p-.02)/.88);cs+=(target-cs)*.12;if(Math.abs(target-cs)<.0004)cs=target;
  const N=LAYERS.length;let idx=0;
  LAYERS.forEach(([n,g],i)=>{const st=i/N*.9,k=clamp((cs-st)/(.9/N*1.6));if(k>0)idx=i;
    const drop=(1-eo(k))*(18+i*2);let squash=1;if(k>.55&&k<1){const q=(k-.55)/.45;squash=1-Math.sin(q*Math.PI)*.12}
    g.position.y=targets[i]+drop;g.scale.set(1+(1-squash)*.5,squash,1+(1-squash)*.5);g.visible=k>0;g.rotation.y=(1-eo(k))*(i%2?1.4:-1.4);
    if(g.userData.mesh)melt(g,eo(clamp((k-.6)/.4)))});
  const built=clamp((cs-.0)/.9);
  // gira siempre; mas rapido al terminar y nunca se para
  const speed=.35+ss(.85,1,cs)*.55;spin+=dt*speed;mx+=(tmx-mx)*.05;burger.rotation.y=spin+mx*1.2;burger.rotation.z=Math.sin(now/1600)*.025;
  const hF=8+ (TOTAL-8)*ss(0,1,built);const camD=hF*2.55+12;cam.position.set(0,hF*.55+camD*.42,camD);cam.lookAt(0,hF*.42,0);
  // marcador
  const m=Math.round(clamp(cs/.9)*90);minEl.textContent=(cs>=.9&&p>.9)?"90+3'":m+"'";
  let nm=cs<=0.001?'Calentamiento':LAYERS[idx][0];if(cs>=.9)nm='Lista para comer';if(nm!==lastName){nowEl.innerHTML=`<span>${nm}</span>`;lastName=nm}
  big.style.setProperty('--k',clamp(cs/.9).toFixed(3));
  if(cs>=.9&&doneAt<0)doneAt=now;if(cs<.9)doneAt=-1;flash.style.opacity=doneAt>0?Math.max(0,1-(now-doneAt)/700):0;
  hint.style.opacity=1-ss(0,.03,p);B.classList.toggle('done',p>.93);
  renderer.render(scene,cam);requestAnimationFrame(render)}
layout();addEventListener('resize',()=>{clearTimeout(window.__r);window.__r=setTimeout(layout,150)});
if(R){cs=1}
requestAnimationFrame(render);
