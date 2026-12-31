/* The voices page */
{const cols=['red','rose','bone'],wall=$('#wall');let p,cur=0;
 wall.innerHTML=VOICES.map((v,i)=>`<label class="${cols[(i+(i>>3))%3]}"><input type="radio" name="voice" value="${i}"${i?'':' checked'}>${mark(v)}<b>${v.name}</b><small>${v.error.toFixed(1)}% error</small></label>`).join('');
 const b=$('#dock-play'),bar=$('#dock-wave');let W;const text=SPEAK.lines[0].text;
 const pick=(i,go)=>{p?.pause();cur=i;const v=VOICES[i];$('#dock-mark').innerHTML=mark(v);$('#dock-name').textContent=v.name;$('#dock-scores').textContent=`${v.error.toFixed(1)}% wrong characters, ${v.pace.toFixed(1)} characters a second, ${v.natural.toFixed(2)} for naturalness`;
  if(W)W.seed=i+3;else W=new Wave(bar,3);p=new Player({audio:v.audio,seconds:text.length/v.pace,state:on=>playButton(b,on,v.name),tick:(t,s)=>{W.at(t/s);slide(bar,t,s)}});playButton(b,false,v.name);W.draw();p.seek(0);$('#dock-note').hidden=!p.silent;if(go)p.play()};
 pick(0);b.onclick=()=>p.toggle();scrub(bar,{get seconds(){return p.seconds},get t(){return p.t},seek:t=>p.seek(t)});wall.addEventListener('change',e=>pick(+e.target.value,true));$('#dock-text').textContent=text;
 const three=[2,0,1].map(i=>[VOICES[i].name,VOICES[i].error,0]);$('#bars').innerHTML=[...three,['Real recordings',4.6,1]].map(([n,v,r])=>`<div><b>${n}</b><span class="track"><i${r?' class="real"':''} style="width:${v/4.6*100}%"></i></span><strong>${v.toFixed(1)}%</strong></div>`).join('')}
