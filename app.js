'use strict';
const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s));
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const safeUrl=s=>{try{const u=new URL(s);return u.protocol==='https:'?esc(u.href):'#'}catch{return '#'}};
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
try{document.documentElement.dataset.theme=localStorage.getItem('theme')||'light'}catch{}
$('#theme').addEventListener('click',()=>{const mode=document.documentElement.dataset.theme==='dark'?'light':'dark';document.documentElement.dataset.theme=mode;try{localStorage.setItem('theme',mode)}catch{}});
function art(kind){let body='';const line='#b7d4c0',gold='#e8b477';if(kind==='wave'){body=`<path d="M0 65 ${Array.from({length:100},(_,i)=>`L${i*4} ${65+Math.sin(i*1.25)*Math.sin(i*.12)*32}`).join(' ')}" stroke="${gold}" fill="none" stroke-width="2"/>`;for(let i=0;i<4;i++)body+=`<circle cx="310" cy="65" r="${20+i*15}" fill="none" stroke="${line}" opacity=".3"/>`;}else if(kind==='spectrum'){for(let i=0;i<60;i++){let h=8+Math.abs(Math.sin(i*.7)*Math.cos(i*.19))*72;body+=`<rect x="${i*7}" y="${(123-h)/2}" width="4" height="${h}" rx="1" fill="${i%3===0?gold:line}" opacity="${.4+i%5*.12}"/>`}}else if(kind==='map'){for(let i=0;i<8;i++)body+=`<path d="M-10 ${20+i*15} Q85 ${-20+i*14} 170 ${35+i*10} T420 ${20+i*14}" stroke="${line}" fill="none" opacity=".7"/>`;body+=`<path d="M0 112 L130 65 220 78 340 12 410 25" fill="none" stroke="${gold}" stroke-width="3" stroke-dasharray="6 5"/>`;}else if(kind==='array'){const pts=[[80,35],[200,28],[320,35],[80,95],[200,100],[320,95]];for(const[x,y]of pts){body+=`<line x1="${x}" y1="${y}" x2="205" y2="61" stroke="${line}" stroke-dasharray="4 5"/><circle cx="${x}" cy="${y}" r="6" fill="${line}"/>`}body+=`<circle cx="205" cy="61" r="13" fill="none" stroke="${gold}" stroke-width="2"/><circle cx="205" cy="61" r="4" fill="${gold}"/>`;}else if(kind==='vision'){for(let i=0;i<5;i++)body+=`<rect x="${35+i*72}" y="${25+(i%2)*24}" width="55" height="45" fill="none" stroke="${i%2?gold:line}" stroke-width="1.5"/><circle cx="${62+i*72}" cy="${45+(i%2)*24}" r="9" fill="${line}" opacity=".6"/>`;}else{for(let i=0;i<8;i++)body+=`<path d="M${i*52} 120 L${i*52+26} ${45+(i%3)*15} L${i*52+52} 120" fill="none" stroke="${line}" opacity=".6"/>`;body+=`<path d="M155 55 Q200 115 245 55 M161 61 Q200 98 239 61 M170 65 Q200 85 230 65" fill="none" stroke="${gold}" stroke-width="2"/><ellipse cx="194" cy="53" rx="10" ry="16" fill="${line}" transform="rotate(-20 194 53)"/><ellipse cx="214" cy="53" rx="10" ry="16" fill="${line}" transform="rotate(20 214 53)"/>`;}return `<svg viewBox="0 0 400 123" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${body}</svg>`}
$('#project-grid').innerHTML=projects.map((p,i)=>`<article class="project" data-tags="${p.tags.join(' ')}"><div class="project-art">${art(p.kind)}</div><div class="project-content"><p class="eyebrow">${esc(p.status)}</p><h3>${esc(p.title)}</h3><p>${esc(p.desc)}</p><div class="stat">${esc(p.stat)}</div><details><summary>Explore project</summary><p>${esc(p.detail)}</p>${p.link?`<a href="${safeUrl(p.link)}">${esc(p.label)} ↗</a>`:''}</details></div></article>`).join('');
$$('[data-filter]').forEach(b=>b.addEventListener('click',()=>{$$('[data-filter]').forEach(x=>{x.classList.toggle('active',x===b);x.setAttribute('aria-pressed',String(x===b))});$$('.project').forEach(p=>p.hidden=b.dataset.filter!=='all'&&!p.dataset.tags.split(' ').includes(b.dataset.filter))}));
let pubFilter='all';function renderPubs(){let q=$('#pub-search').value.trim().toLowerCase();let list=publications.filter(p=>(pubFilter==='all'||p[0]===pubFilter)&&p.join(' ').toLowerCase().includes(q));$('#pub-list').innerHTML=list.length?list.map(p=>`<article class="pub"><div><span class="status">${({published:'Published',review:'Under review',report:'Report'})[p[0]]}</span><span class="year">${esc(p[1])}</span></div><div><h3>${esc(p[2])}</h3>${p[3]?`<p>${esc(p[3]).replace(/Saini, A\./g,'<strong>Saini, A.</strong>')}</p>`:''}<p><em>${esc(p[4])}</em></p>${p[5]?`<a class="doi" href="https://doi.org/${esc(p[5])}">DOI ↗</a>`:''}</div></article>`).join(''):'<p>No matching research outputs.</p>'}renderPubs();$('#pub-search').addEventListener('input',renderPubs);$$('[data-pub]').forEach(b=>b.addEventListener('click',()=>{pubFilter=b.dataset.pub;$$('[data-pub]').forEach(x=>{x.classList.toggle('active',x===b);x.setAttribute('aria-pressed',String(x===b))});renderPubs()}));
$('#wildtrax-projects').innerHTML=wildtraxProjects.map(p=>`<div class="dataset"><a href="${safeUrl(p.url)}">${esc(p.title)} ↗</a><p>${esc(p.access)} · ${esc(p.description||'')}</p></div>`).join('');
// Deterministic synthetic signal and noise (not field data).
const c=$('#signal'),ctx=c.getContext('2d'),slider=$('#noise');let seed=85;function rand(){seed=(seed*1664525+1013904223)>>>0;return seed/4294967296}const noise=Array.from({length:c.width},()=> (rand()+rand()+rand()-1.5)*.9);function signal(t){return (.15+.75*Math.pow(Math.sin(t*Math.PI*3),2))*Math.sin(t*2*Math.PI*18)}function render(){const db=Number(slider.value),amp=Math.pow(10,db/20),w=c.width,h=c.height;ctx.clearRect(0,0,w,h);ctx.strokeStyle='#45675a';ctx.lineWidth=1;for(let y=20;y<h;y+=37){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(w,y);ctx.stroke()}function draw(color,fn){ctx.beginPath();ctx.strokeStyle=color;ctx.lineWidth=1.6;for(let x=0;x<w;x++){let y=h/2-fn(x)*48;x===0?ctx.moveTo(x,y):ctx.lineTo(x,y)}ctx.stroke()}draw('#a9d8c0',x=>signal(x/w));draw('#e8b477',x=>signal(x/w)+amp*noise[x]);$('#noise-value').textContent=`${db>0?'+':''}${db} dB`;$('#snr-label').textContent=`Model SNR ${-db>0?'+':''}${-db} dB`;const radius=100*Math.pow(10,(-30-db)/20);$('#radius').textContent=`${radius.toFixed(1)}%`;$('#radius-bar').style.width=`${radius}%`;}slider.addEventListener('input',render);$('#reset').addEventListener('click',()=>{slider.value=-12;render()});render();
// Real field recording, with a separately generated background noise layer.
// Original recording remains unmodified on the source server; playback mix is ephemeral.
const ovenbirdURL='https://upload.wikimedia.org/wikipedia/commons/e/e9/Seiurus_aurocapilla_-_Ovenbird_XC77882.mp3';
let audioContext, noiseSource=null, noiseGain=null, bird=null, starting=false, generation=0;
const listen=$('#listen'), audioStatus=$('#audio-status');
function updateNoise(){if(noiseGain&&audioContext){const db=Number(slider.value);noiseGain.gain.setTargetAtTime(.065*Math.pow(10,db/20),audioContext.currentTime,.06)}}
slider.addEventListener('input',updateNoise);$('#reset').addEventListener('click',updateNoise);
function stopAudio(message='Playback stopped.'){
  generation++;starting=false;
  if(bird){bird.pause();bird.removeAttribute('src');bird.load();bird=null;}
  if(noiseSource){try{noiseSource.stop()}catch{}noiseSource.disconnect();noiseSource=null;}
  if(noiseGain){noiseGain.disconnect();noiseGain=null;}
  listen.textContent='▷ Listen to Ovenbird';audioStatus.textContent=message;
}
listen.addEventListener('click',async()=>{
  if(bird||starting){stopAudio();return;}
  const id=++generation;starting=true;listen.textContent='■ Cancel';audioStatus.textContent='Loading the Ovenbird recording…';
  try{
    const AC=window.AudioContext||window.webkitAudioContext;
    if(!AC)throw Error('Web Audio is unavailable');
    audioContext=audioContext||new AC();
    const resume=audioContext.resume();
    const media=new Audio();bird=media;media.preload='auto';media.loop=true;media.volume=.23;media.src=ovenbirdURL;
    // Native media playback avoids requiring cross-origin decoding permission.
    const play=media.play();await Promise.all([resume,play]);
    if(id!==generation)return;
    const sr=audioContext.sampleRate, buf=audioContext.createBuffer(1,sr*4,sr),data=buf.getChannelData(0);
    let last=0,ss=0;for(let i=0;i<data.length;i++){last=.80*last+.20*(Math.random()*2-1);data[i]=last;ss+=last*last;}
    const rms=Math.sqrt(ss/data.length)||1;for(let i=0;i<data.length;i++)data[i]/=rms;
    noiseSource=audioContext.createBufferSource();noiseSource.buffer=buf;noiseSource.loop=true;
    noiseGain=audioContext.createGain();noiseGain.gain.value=.065*Math.pow(10,Number(slider.value)/20);
    noiseSource.connect(noiseGain);noiseGain.connect(audioContext.destination);noiseSource.start();
    starting=false;listen.textContent='■ Stop audio';audioStatus.textContent='Playing real Ovenbird song. Adjust the slider to change the simulated background noise.';
    media.addEventListener('error',()=>{if(id===generation)stopAudio('Recording unavailable. Use the original recording link below.');});
  }catch(e){if(id===generation)stopAudio('Audio could not be loaded here. Try again or open the original recording link below.');}
});
window.addEventListener('pagehide',()=>stopAudio());
let start=null;function waveFrame(ms){if(start===null)start=ms;const phase=(ms-start)/1200;const d=Array.from({length:151},(_,i)=>{let x=i*460/150,y=35+Math.sin(i*.44+phase*2)*Math.sin(i*.075+phase)*Math.sin(i*Math.PI/150)*23;return `${i?'L':'M'}${x.toFixed(1)} ${y.toFixed(1)}`}).join(' ');$('#hero-wave').setAttribute('d',d);if(!reduced)requestAnimationFrame(waveFrame)}requestAnimationFrame(waveFrame);
