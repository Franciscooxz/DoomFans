(function(root){
'use strict';
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
function smooth(a,b,v){const t=clamp((v-a)/(b-a));return t*t*(3-2*t);}
function sectionProgress(top,height,viewport){return clamp(-top/Math.max(1,height-viewport));}
function state(progress){const p=clamp(progress),reveal=smooth(.22,.67,p);return {progress:p,maskReveal:reveal,imageScale:1+.1*p,maskScale:1.12-.1*reveal,firstOpacity:1-smooth(.10,.31,p),firstX:-p*16,secondOpacity:smooth(.23,.42,p)*(1-smooth(.62,.78,p)),secondX:(1-smooth(.23,.42,p))*12,finalOpacity:smooth(.72,.94,p),finalScale:.84+.16*smooth(.72,.98,p)};}
function letter(progress,index){const t=smooth(.69+index*.025,.86+index*.025,clamp(progress));return {opacity:t,y:(1-t)*110,rotation:(1-t)*(index%2?-7:7)};}
root.ArchiveMotion={clamp,smooth,sectionProgress,state,letter};
})(globalThis);
