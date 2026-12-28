/* Echo lettering, voice marks and ribbons. Nothing here needs editing to change content. */
const C={black:'#100a0c',wine:'#4b0d1e',red:'#e2441d',rose:'#d8918c',bone:'#efe2cd',d1:'#1f0a10',d2:'#2e0b15',w2:'#571024'};
const still=matchMedia('(prefers-reduced-motion: reduce)');
const NS='http://www.w3.org/2000/svg',cyc=(n,...c)=>Array.from({length:n},(_,i)=>c[i%c.length]);
const ring=(d,w,c)=>`<path d="${d}" fill="${c}" stroke="${c}" stroke-width="${w}" stroke-linejoin="round"/>`;
const echo=(k,cols,step,fill)=>cols.map((c,i)=>ring(WORDS[k].d,2*step*(cols.length-i),c)).join('')+`<path d="${WORDS[k].d}" fill="${fill}"/>`;
const g=(x,y,s,b)=>`<g transform="translate(${x} ${y}) scale(${s})">${b}</g>`;
const POSTER={
  sun:[C.black,()=>g(98,278,.23,echo('sun',[...cyc(14,C.d2,C.black),...cyc(22,C.red,C.black)],17,C.bone))],
  bol:[C.wine,()=>g(97,312,.18,echo('bol',[...cyc(10,C.wine,C.red),C.wine,C.rose,C.wine],40,C.bone))],
  ko:[C.black,()=>{const a=cyc(17,C.wine,C.black),b=cyc(17,C.red,C.black);return g(75,318,.215,a.map((c,i)=>ring(WORDS.ko.d,84*(17-i),c)+ring(WORDS.q.d,84*(17-i),b[i])).join('')+`<path d="${WORDS.ko.d}" fill="${C.rose}"/><path d="${WORDS.q.d}" fill="${C.bone}"/>`)}],
  lekh:[C.wine,()=>g(50,248,.2,cyc(40,C.wine,C.red,C.wine,C.rose).map((c,i)=>`<g transform="translate(${25*(40-i)} ${23*(40-i)})">${ring(WORDS.lekh.d,14,c)}</g>`).join('')+`<path d="${WORDS.lekh.d}" fill="${C.bone}"/>`)]
};
const poster=k=>`<svg viewBox="0 0 480 480" aria-hidden="true"><rect width="480" height="480" fill="${POSTER[k][0]}"/>${POSTER[k][1]()}</svg>`;

/* A word with rings that travel outward. place(w,h) gives [x, y, scale]. */
class Echo{
  constructor(el,{word,quiet,bright,step,fill,place,rings,drift=0}){
    Object.assign(this,{el,place,step,drift,push:0,t:0,seen:false});
    const n=innerWidth<700?Math.min(rings,20):rings,b=bright.length,d=WORDS[word].d;this.n=n;this.b=b;
    el.innerHTML=`<svg width="100%" height="100%" aria-hidden="true"><g>${cyc(n+2,...quiet).map((c,i)=>ring(d,2*step*(n+b-i),c)).join('')}${bright.map((c,i)=>ring(d,2*step*(b-i),c)).join('')}<path d="${d}" fill="${fill}"/></g></svg>`;
    this.g=el.querySelector('g');this.q=[...this.g.children].slice(0,n+2);
    const ro=new ResizeObserver(()=>this.fit());ro.observe(el);this.fit();
    const io=new IntersectionObserver(e=>{this.seen=e[0].isIntersecting;this.go()});io.observe(el);still.addEventListener('change',()=>this.go());
  }
  fit(){const w=this.el.clientWidth,h=this.el.clientHeight;if(!w)return;const [x,y,s]=this.place(w,h);this.g.setAttribute('transform',`translate(${x} ${y}) scale(${s})`)}
  set loud(v){this.push=v?1:0;this.go()}
  go(){if(this.on||!this.seen||still.matches||!(this.drift||this.push))return;this.on=true;let last=0;
    const f=now=>{if(!this.seen||still.matches||!(this.drift||this.push)){this.on=false;return}requestAnimationFrame(f);if(now-last<33)return;const dt=Math.min(.1,(now-last)/1000);last=now;
      this.t=(this.t+dt*(this.drift+this.push*1.4))%1;this.q.forEach((p,i)=>p.setAttribute('stroke-width',2*this.step*(this.n+this.b-i+this.t*2)))};requestAnimationFrame(f)}
}
/* A voice's own mark, scaled between the lowest and highest voice. More petals = faster, deeper = more errors, more twist = more natural. */
const span=k=>{const v=VOICES.map(x=>x[k]);const a=Math.min(...v),b=Math.max(...v);return x=>(x-a)/(b-a)},S1=span('pace'),S2=span('error'),S3=span('natural');
function mark(v,rings=6){
  const lobes=Math.round(3+9*S1(v.pace)),deep=.07+.17*S2(v.error),twist=(.36+3.3*S3(v.natural))/lobes;let o='';
  for(let k=0;k<rings;k++){let d='';for(let a=0;a<=360;a+=4){const t=a*Math.PI/180,r=(47-k*7.2)*(1-deep+deep*Math.cos(lobes*t+k*twist));d+=(a?'L':'M')+(50+r*Math.cos(t)).toFixed(1)+' '+(50+r*Math.sin(t)).toFixed(1)}o+=`<path d="${d}z"/>`}
  return `<svg class="mark" viewBox="0 0 100 100" aria-hidden="true">${o}</svg>`;
}
/* One band per speaker; it swells while they talk. */
function ribbon(w,cy,spans,thin,fat,color,ground,lines,amp,phase){
  const th=x=>{let v=0;for(const [a,b] of spans){const A=a*w,B=b*w,e=Math.min(w*.03,(B-A)/2);v=Math.max(v,x<A-e||x>B+e?0:x>=A+e&&x<=B-e?1:.5-.5*Math.cos(Math.PI*((x<A+e?x-A+e:B+e-x)/(2*e))))}return thin+(fat-thin)*v};
  const N=Math.max(90,Math.round(w/9)),mid=x=>cy+amp*Math.sin(x/w*6.2+phase),xs=Array.from({length:N+1},(_,i)=>i*w/N),T=xs.map(th);
  const path=k=>'M'+xs.map((x,i)=>`${x.toFixed(1)} ${(mid(x)-Math.max(1.2,T[i]*k)/2).toFixed(1)}`).join('L')+'L'+xs.map((x,i)=>`${x.toFixed(1)} ${(mid(x)+Math.max(1.2,T[i]*k)/2).toFixed(1)}`).reverse().join('L')+'z';
  let o=`<path d="${path(1)}" fill="${color}"/>`;for(let i=0;i<lines;i++)o+=`<path d="${path(1-(i+1)/(lines+1))}" fill="${i%2?color:ground}"/>`;return o;
}
/* Waveform lines. Real levels can replace this once there is a recording. */
function levels(n,seed=5){let s=seed*7919%2147483647;const r=()=>(s=s*16807%2147483647)/2147483647;return Array.from({length:n},(_,i)=>{const x=i/n*24;return Math.max(.02,Math.min(1,Math.abs(Math.sin(x*1.7+seed)*Math.sin(x*.61+.6*seed))*.85+r()*.16*Math.abs(Math.sin(x*.9))))})}
class Wave{
  constructor(el,seed){this.el=el;this.seed=seed||5;this.p=0;const ro=new ResizeObserver(()=>this.draw());ro.observe(el);this.draw()}
  draw(){const w=this.el.clientWidth,h=this.el.clientHeight;if(!w)return;const n=Math.round(w/2.95),L=levels(n,this.seed);let d='';L.forEach((v,i)=>d+=`M${(i*w/n+1).toFixed(1)} ${(h/2-v*h/2).toFixed(1)}v${(v*h).toFixed(1)}`);
    const id='w'+Math.random().toString(36).slice(2,8);this.el.innerHTML=`<svg width="${w}" height="${h}" aria-hidden="true"><clipPath id="${id}"><rect height="${h}"/></clipPath><path d="${d}" stroke="#6b3040" stroke-width="1.4"/><path d="${d}" stroke="${C.red}" stroke-width="1.4" clip-path="url(#${id})"/></svg>`;this.r=this.el.querySelector('rect');this.w=w;this.at(this.p)}
  at(p){this.p=p;this.r?.setAttribute('width',p*this.w)}
}
/* Plays a recording if there is one; otherwise keeps time silently. */
class Player{
  constructor({audio,seconds,tick,state}){Object.assign(this,{seconds,tick,state,t:0,on:false});if(audio){this.a=new Audio(audio);this.a.preload='none';this.a.onended=()=>this.end();this.a.onloadedmetadata=()=>{if(isFinite(this.a.duration))this.seconds=this.a.duration}}}
  get silent(){return !this.a}
  toggle(){this.on?this.pause():this.play()}
  play(){if(this.on)return;Player.now?.pause();Player.now=this;if(this.t>=this.seconds-.02)this.seek(0);this.on=true;this.state?.(true);if(this.a){this.a.currentTime=this.t;this.a.play().catch(()=>this.pause())}let last=performance.now();const f=now=>{if(!this.on)return;this.t=this.a?this.a.currentTime:this.t+(now-last)/1000;last=now;if(this.t>=this.seconds)return this.end();this.tick(this.t,this.seconds);requestAnimationFrame(f)};requestAnimationFrame(f)}
  pause(){if(!this.on)return;this.on=false;this.a?.pause();this.state?.(false)}
  end(){this.t=this.seconds;this.tick(this.t,this.seconds);this.pause()}
  seek(t){this.t=Math.max(0,Math.min(this.seconds,t));if(this.a)this.a.currentTime=this.t;this.tick(this.t,this.seconds)}
}
const PLAY='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4l14 8-14 8z"/></svg>',PAUSE='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 4h4v16H6zM14 4h4v16h-4z"/></svg>';
const mmss=s=>`${Math.floor(s/60)}:${String(Math.floor(s%60)).padStart(2,'0')}`,$=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const playButton=(b,on,what)=>{b.innerHTML=on?PAUSE:PLAY;b.setAttribute('aria-label',(on?'Pause ':'Play ')+what)};
/* A bar you can click, drag or move with the arrow keys */
function scrub(el,p){const to=e=>{const r=el.getBoundingClientRect();p.seek((e.clientX-r.left)/r.width*p.seconds)};el.addEventListener('pointerdown',e=>{if(e.button)return;to(e);if(e.pointerType!=='touch'){el.setPointerCapture(e.pointerId);el.onpointermove=to}});const stop=()=>el.onpointermove=null;el.addEventListener('pointerup',stop);el.addEventListener('pointercancel',stop);
  el.addEventListener('keydown',e=>{const d={ArrowRight:1,ArrowUp:1,ArrowLeft:-1,ArrowDown:-1}[e.key];if(d){e.preventDefault();p.seek(p.t+d*p.seconds/20)}else if(e.key==='Home'||e.key==='End'){e.preventDefault();p.seek(e.key==='Home'?0:p.seconds)}})}
const slide=(el,t,s)=>{el.setAttribute('aria-valuenow',Math.round(t/s*100));el.setAttribute('aria-valuetext',`${mmss(t)} of ${mmss(s)}`)};
if(!SITE.progress)$$('.wip').forEach(e=>e.remove());
for(const e of $$('[data-name]'))e.textContent=SITE.name;for(const k of ['github','agent','portfolio'])for(const e of $$(`[data-link=${k}]`))e.href=SITE[k];
for(const e of $$('[data-release]')){const u=RELEASE[e.dataset.release];if(u)e.innerHTML=`<a class="btn line" href="${u}">Get the model</a>`;else e.remove()}
