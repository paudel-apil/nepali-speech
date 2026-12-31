/* The home page */
$$('[data-poster]').forEach(e=>e.innerHTML=poster(e.dataset.poster));
const QUIET=[C.black,C.d1],LOUD=[C.d2,C.wine,C.red,C.black,C.rose,C.black];
const hero=new Echo($('#hero-art'),{word:'bol',quiet:QUIET,bright:LOUD,step:40,fill:C.bone,rings:26,drift:.14,place:(w,h)=>{if(w<900){const s=Math.min(.24,(w-85)/1700);return[(w-1592*s)/2,Math.min(h*.41,150+790*s),s]}const s=Math.min(.41*w/1440,.46*h/900);return[w*.952-1612*s-85*s*2.1,h*.35+395*s*.98,s]}});
new Echo($('#foot-art'),{word:'awaaz',quiet:[C.d1,C.black],bright:[],step:34,fill:C.red,rings:36,drift:.1,place:(w,h)=>{if(w<900){const s=Math.min(.16,(w-105)/2600);return[(w-2588*s)/2,165,s]}const s=.21*Math.min(1.2,w/1440);return[w*.94-2588*s,h/2+60,s]}});
const mouth=new Echo($('#speak-art'),{word:'bol',quiet:[C.wine,C.w2],bright:[C.wine,C.red,C.wine,C.rose,C.wine],step:40,fill:C.bone,rings:40,place:(w,h)=>{if(w<900){const s=Math.min(.22,(w-80)/2000);return[(w-1592*s)/2,215,s]}const s=.29*Math.min(1.15,w/1440);return[w*.0625,h*.6,s]}});

/* Listen */
{const words=LISTEN.text.split(' '),tot=words.reduce((a,x)=>a+x.length+1,0);let c=0;const at=LISTEN.at||words.map(x=>{const t=c/tot*(LISTEN.seconds-.5)+.15;c+=x.length+1;return t});
 const box=$('#heard'),W=new Wave($('#wave'));box.innerHTML=words.map(()=>'<span></span>').join('');[...box.children].forEach((e,i)=>e.textContent=words[i]);const b=$('#listen-play'),bar=$('#wave');
 const p=new Player({audio:LISTEN.audio,seconds:LISTEN.seconds,state:on=>playButton(b,on,'the recording'),tick:(t,s)=>{W.at(t/s);slide(bar,t,s);$('#listen-time').textContent=`${mmss(t)} / ${mmss(s)}`;const i=t>=s-.02?words.length:at.filter(a=>a<=t).length-1;[...box.children].forEach((e,j)=>e.className=j<i?'':j===i?'now':'yet')}});
 playButton(b,false,'the recording');const start=LISTEN.seconds*.48;b.onclick=()=>{if(p.t===start)p.seek(0);p.toggle()};scrub(bar,p);p.seek(start);if(p.silent)$('#listen-note').hidden=false;
 $('#hero-go').onclick=e=>{e.preventDefault();$('#listen').scrollIntoView({behavior:still.matches?'auto':'smooth'});p.seek(0);p.play()}}

/* Speak */
{const f=$('#line');f.value=SPEAK.text;const grow=()=>{f.style.height='auto';f.style.height=f.scrollHeight+'px'};f.oninput=grow;new ResizeObserver(grow).observe(f.parentNode);document.fonts?.ready.then(grow);
 const vs=VOICES.slice(0,3),col=['red','rose','bone'];$('#voices').insertAdjacentHTML('afterbegin',vs.map((v,i)=>`<label class="voice ${col[i]}"><input type="radio" name="voice" value="${i}"${i?'':' checked'}>${mark(v,5)}<b>${v.name}</b></label>`).join(''));
 $('#moods').innerHTML=SPEAK.moods.map((m,i)=>`<label><input type="radio" name="mood" value="${m}"${i?'':' checked'}><span>${m}</span></label>`).join('');
 const b=$('#say'),n=$('#say-note');let p;
 b.onclick=()=>{if(p?.on)return p.pause();const v=vs[+$('[name=voice]:checked').value],secs=Math.max(1.5,f.value.trim().length/v.pace);p=new Player({audio:f.value.trim()===SPEAK.text&&$('[name=mood]:checked').value===SPEAK.moods[0]?v.audio:'',seconds:secs,tick:(t,s)=>f.parentNode.style.setProperty('--p',t/s),state:on=>{mouth.loud=on;b.innerHTML=(on?PAUSE+'Stop':PLAY+'Say it')}});n.textContent=p.silent?`A silent preview: only the sample line in the ${SPEAK.moods[0]} mood is recorded here. ${v.name} would take about ${secs.toFixed(0)} seconds to say this.`:'';p.play()};b.innerHTML=PLAY+'Say it'}

/* Who? */
{const cv=$('#ribbons'),cols=[C.red,C.rose,C.bone],D=WHO.seconds,sp=cols.map((_,i)=>WHO.turns.filter(t=>t.who===i).map(t=>[t.from/D,t.to/D]));let head,ph=0;
 const draw=()=>{const w=cv.clientWidth,h=cv.clientHeight;if(!w)return;cv.innerHTML=`<svg width="${w}" height="${h}" aria-hidden="true">${cols.map((c,i)=>ribbon(w,h*[.22,.52,.82][i],sp[i],w<700?3:5,h*.24,c,C.black,4,h*.035,i*1.9+ph)).join('')}<rect id="head" width="2" height="${h}" fill="${C.bone}"/></svg>`;head=$('#head');mv(p?.t||0)},mv=t=>head?.setAttribute('x',t/D*cv.clientWidth-1);
 const talk=$('#talk');talk.innerHTML=cols.map((c,i)=>`<button class="${['red','rose','bone'][i]}"><small></small><span lang="ne"></span></button>`).join('');
 const b=$('#who-play');let p;const show=t=>[...talk.children].forEach((e,i)=>{const mine=WHO.turns.filter(x=>x.who===i),cur=mine.filter(x=>x.from<=t).pop()||mine[0];e.turn=cur;e.firstChild.textContent=`Voice ${i+1}, ${mmss(cur.from)}`;e.lastChild.textContent=cur.text;e.classList.toggle('talking',t>=cur.from&&t<=cur.to)});
 p=new Player({audio:WHO.audio,seconds:D,state:on=>playButton(b,on,'the conversation'),tick:(t,s)=>{mv(t);show(t);slide(cv,t,s);$('#who-time').textContent=`${mmss(t)} / ${mmss(s)}`}});
 new ResizeObserver(draw).observe(cv);playButton(b,false,'the conversation');b.onclick=()=>p.toggle();scrub(cv,p);[...talk.children].forEach(e=>e.onclick=()=>{p.seek(e.turn.from+.01);p.play()});p.seek(0);if(p.silent)$('#who-note').hidden=false}

/* Write */
{let i=0,j=0;const r=$('#roman'),d=$('#deva'),set=()=>{r.textContent=WRITE[i][0];d.textContent=WRITE[i][1]};set();$('#another').onclick=()=>{i=(i+1)%WRITE.length;set()};
 const u=()=>{$('#uni-word').textContent=UNIVERSAL[j].word;$('#scripts').innerHTML=Object.entries(UNIVERSAL[j].in).map(([k,v])=>`<li><span>${k}</span><b class="${k.toLowerCase()}">${v}</b></li>`).join('')};u();$('#uni-next').onclick=()=>{j=(j+1)%UNIVERSAL.length;u()}}
