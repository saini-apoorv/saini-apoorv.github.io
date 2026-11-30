'use strict';
(()=>{
const film=document.getElementById('hero-video'), toggle=document.getElementById('film-toggle'), sound=document.getElementById('film-sound'), volume=document.getElementById('film-volume'), status=document.getElementById('film-status'), lab=document.getElementById('field-audio'), hero=document.getElementById('home');
const motion=matchMedia('(prefers-reduced-motion: reduce)');
let userPaused=motion.matches, visible=true, soundEnabled=false;
film.muted=true; film.volume=.35; if(motion.matches){film.autoplay=false;film.pause();}
function render(){toggle.textContent=film.paused?'▷ Play video':'Ⅱ Pause video';toggle.setAttribute('aria-label',film.paused?'Play background video':'Pause background video');sound.textContent=film.muted?'♫ Enable music':'♫ Mute music';sound.setAttribute('aria-pressed',String(!film.muted));}
function tryPlay(){if(userPaused||!visible||document.hidden)return;film.play().catch(()=>{status.textContent='Autoplay unavailable. Press Play video.';render()});}
function muteFilm(){soundEnabled=false;film.muted=true;render();}
toggle.addEventListener('click',()=>{if(film.paused){userPaused=false;hero.classList.add('allow-motion');tryPlay()}else{userPaused=true;film.pause()}render()});
sound.addEventListener('click',()=>{if(!film.muted){muteFilm();return}if(!lab.paused)lab.pause();soundEnabled=true;film.muted=false;userPaused=false;hero.classList.add('allow-motion');tryPlay();render()});
volume.addEventListener('input',()=>{film.volume=Number(volume.value)/100;if(film.volume===0)muteFilm()});
lab.addEventListener('play',muteFilm);
film.addEventListener('play',render);film.addEventListener('pause',render);film.addEventListener('volumechange',render);film.addEventListener('error',()=>{status.textContent='Film unavailable; showing a still image.';toggle.disabled=true;sound.disabled=true});
// Pause when the film is out of sight, resume only if not manually paused.
if('IntersectionObserver' in window)new IntersectionObserver(([entry])=>{visible=entry.intersectionRatio>=0.12;if(visible){if(!soundEnabled)film.muted=true;tryPlay()}else{muteFilm();film.pause()}},{threshold:0.12}).observe(hero);
document.addEventListener('visibilitychange',()=>{if(document.hidden){muteFilm();film.pause()}else tryPlay()});
motion.addEventListener?.('change',e=>{if(e.matches){userPaused=true;hero.classList.remove('allow-motion');muteFilm();film.pause()}else{userPaused=false;tryPlay()}});
render();tryPlay();
})();
