(()=>{const D=document,B=D.body,clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),ss=(a,b,v)=>{const t=clamp((v-a)/(b-a));return t*t*(3-2*t)};
const N=72,F=[],cv=D.getElementById('bcv'),g=cv.getContext('2d'),stage=D.getElementById('stage'),jumbo=D.getElementById('jumbo'),big=D.getElementById('big');
const hero=D.querySelector('.hero'),minEl=D.getElementById('min'),nowEl=D.getElementById('now'),hint=D.getElementById('hint'),flash=D.getElementById('flash');
const STEPS=[[0,'Pan de abajo'],[6,'Salsa'],[12,'Lechuga'],[22,'Tomate'],[28,'Carne y cheddar'],[38,'Cebolla'],[57,'Pan de arriba']];
function load(i){const im=new Image();im.decoding='async';im.onload=()=>{if(i===0&&last<0)draw(0)};im.src='burger/'+String(i).padStart(3,'0')+'.webp';F[i]=im}
load(0);setTimeout(()=>{for(let i=1;i<N;i++)load(i)},60);
let last=-1;function ok(i){return F[i]&&F[i].complete&&F[i].naturalWidth}
function draw(i){let j=i;while(j>0&&!ok(j))j--;if(!ok(j)||j===last)return;g.drawImage(F[j],0,0,640,544);last=j}
function fit(){big.style.fontSize='100px';big.style.fontSize=Math.min(stage.clientHeight*.78,(stage.clientWidth-(stage.clientWidth<860?20:60))/big.firstChild.offsetWidth*100)+'px'}
fit();addEventListener('resize',fit);D.fonts&&D.fonts.ready.then(fit);
let cs=0,lastName='',doneAt=-1;
function frame(now){requestAnimationFrame(frame);const r=hero.getBoundingClientRect();if(r.bottom<0)return;
 const p=clamp(-r.top/(r.height-innerHeight)),target=clamp((p-.02)/.88);cs+=(target-cs)*.14;if(Math.abs(target-cs)<.0004)cs=target;
 const fi=Math.round(clamp(cs/.92)*(N-1));draw(fi);
 let nm=cs<=.001?'Calentamiento':STEPS.filter(s=>fi>=s[0]).pop()[1];if(cs>=.92)nm='Lista para comer';if(nm!==lastName){nowEl.innerHTML=`<span>${nm}</span>`;lastName=nm}
 minEl.textContent=(cs>=.92&&p>.9)?"90+3'":Math.round(clamp(cs/.92)*90)+"'";
 const k=clamp(cs/.92).toFixed(3);big.style.setProperty('--k',k);jumbo.style.setProperty('--k',k);
 if(cs>=.92&&doneAt<0)doneAt=now;if(cs<.92)doneAt=-1;flash.style.opacity=doneAt>0?Math.max(0,1-(now-doneAt)/700):0;
 hint.style.opacity=1-ss(0,.03,p);B.classList.toggle('done',p>.93)}
requestAnimationFrame(frame)})();
