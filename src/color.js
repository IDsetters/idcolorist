export const clamp=(v,min=0,max=1)=>Math.min(max,Math.max(min,v));
export function hexToRgb(hex){const h=hex.replace('#','');if(!/^[0-9a-f]{6}$/i.test(h))throw new Error('Invalid HEX');return [0,2,4].map(i=>parseInt(h.slice(i,i+2),16));}
export function rgbToHex([r,g,b]){return '#'+[r,g,b].map(v=>Math.round(clamp(v,0,255)).toString(16).padStart(2,'0')).join('').toUpperCase();}
const lin=v=>{v/=255;return v<=.04045?v/12.92:((v+.055)/1.055)**2.4};
const gam=v=>255*(v<=.0031308?12.92*v:1.055*v**(1/2.4)-.055);
export function rgbToOklab([r,g,b]){r=lin(r);g=lin(g);b=lin(b);const l=.4122214708*r+.5363325363*g+.0514459929*b,m=.2119034982*r+.6806995451*g+.1073969566*b,s=.0883024619*r+.2817188376*g+.6299787005*b;const L=Math.cbrt(l),M=Math.cbrt(m),S=Math.cbrt(s);return [.2104542553*L+.793617785*M-.0040720468*S,1.9779984951*L-2.428592205*M+.4505937099*S,.0259040371*L+.7827717662*M-.808675766*S];}
export function oklabToRgb([L,a,b]){const l=(L+.3963377774*a+.2158037573*b)**3,m=(L-.1055613458*a-.0638541728*b)**3,s=(L-.0894841775*a-1.291485548*b)**3;return [gam(4.0767416621*l-3.3077115913*m+.2309699292*s),gam(-1.2684380046*l+2.6097574011*m-.3413193965*s),gam(-.0041960863*l-.7034186147*m+1.707614701*s)].map(v=>Math.round(clamp(v,0,255)));}
export function rgbToOklch(rgb){const [L,a,b]=rgbToOklab(rgb),C=Math.hypot(a,b);let h=Math.atan2(b,a)*180/Math.PI;if(h<0)h+=360;return [L,C,C<1e-6?0:h];}
export function deltaE(rgb1,rgb2){const a=rgbToOklab(rgb1),b=rgbToOklab(rgb2);return Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2])*100;}
export function luminance(rgb){const [r,g,b]=rgb.map(lin);return .2126*r+.7152*g+.0722*b;}
export function contrast(a,b){const x=luminance(a),y=luminance(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05);}
export function bestText(rgb){const black=contrast(rgb,[0,0,0]),white=contrast(rgb,[255,255,255]);return white>=black?{hex:'#FFFFFF',ratio:white}:{hex:'#000000',ratio:black};}
export function hueFamily(h){if(h<15||h>=345)return'red';if(h<45)return'orange';if(h<75)return'yellow';if(h<165)return'green';if(h<200)return'cyan';if(h<260)return'blue';if(h<300)return'violet';return'magenta';}
