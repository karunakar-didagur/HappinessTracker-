`backgrounds.js`
javascript
// Simple animated background controller with 4 styles.
const canvas = document.getElementById('bgCanvas');
const ctx = canvas.getContext('2d');
let w=0,h=0; function resize(){w=canvas.width=innerWidth;h=canvas.height=innerHeight}
addEventListener('resize',resize);resize();


let mode = localStorage.getItem('bgMode') || 'none';
const bgSelect = document.getElementById('bgSelect');
if(bgSelect) bgSelect.value = mode;
bgSelect && bgSelect.addEventListener('change',(e)=>{mode=e.target.value;localStorage.setItem('bgMode',mode);clearInit();});


let animId; let particles=[];
function clearInit(){particles=[]; cancelAnimationFrame(animId); loop();}


function createParticles(){
particles=[]; for(let i=0;i<120;i++) particles.push({x:Math.random()*w,y:Math.random()*h, vx:(Math.random()-0.5)*0.3, vy:(Math.random()-0.5)*0.3, r:Math.random()*1.8+0.6});
}


function loop(){ctx.clearRect(0,0,w,h);
if(mode==='particles'){
if(!particles.length) createParticles();
for(let p of particles){p.x+=p.vx;p.y+=p.vy; if(p.x<0)p.x=w; if(p.x>w)p.x=0; if(p.y<0)p.y=h; if(p.y>h)p.y=0; ctx.beginPath();ctx.fillStyle='rgba(255,255,255,0.6)';ctx.arc(p.x,p.y,p.r,0,Math.PI*2);ctx.fill()}
}else if(mode==='waves'){
const t=Date.now()/1000; for(let i=0;i<6;i++){const y = h/2 + Math.sin(t*(1+i*0.2) + i)*80*(i/3+0.2); ctx.fillStyle = `rgba(${40+i*30},${80+i*20},${160-i*10},0.06)`; ctx.beginPath(); ctx.moveTo(0,h); ctx.lineTo(0,y); for(let x=0;x<w;x+=20){ const yy = y + Math.sin((x/w)*Math.PI*4 + t*(0.5+i*0.2))*40; ctx.lineTo(x,yy);} ctx.lineTo(w,h); ctx.closePath(); ctx.fill(); }
}else if(mode==='grid'){
const t=Date.now()/2000; ctx.save(); ctx.translate(w/2,h/2); ctx.rotate(Math.sin(t)*0.02);
const gap=80; ctx.strokeStyle='rgba(0,255,200,0.06)'; ctx.lineWidth=1; for(let x=-w;x<w;x+=gap){ctx.beginPath();ctx.moveTo(x,-h);ctx.lineTo(x,h);ctx.stroke()} for(let y=-h;y<h;y+=gap){ctx.beginPath();ctx.moveTo(-w,y);ctx.lineTo(w,y);ctx.stroke()} ctx.restore();
}else if(mode==='bubbles'){
if(!particles.length) for(let i=0;i<60;i++) particles.push({x:Math.random()*w,y:h+Math.random()*h,r:Math.random()*30+8,vy:-(.2+Math.random()*0.8)});
for(let p of particles){p.y+=p.vy; ctx.beginPath();ctx.fillStyle='rgba(255,255,255,0.06)';ctx.arc(p.x,p.y,p.r,0,Math.PI*2);ctx.fill(); if(p.y<-50){p.y=h+Math.random()*100; p.x=Math.random()*w}}
}
animId=requestAnimationFrame(loop);
}
loop();
```


---