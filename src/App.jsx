import {useState,useRef,useEffect} from 'react';
import {motion,useScroll,useTransform,useMotionValueEvent,useReducedMotion,MotionConfig} from 'framer-motion';
import {Sprout,Coffee,Sun,Moon,Minus,Plus,X,Clock,Citrus,Flower2,Wind} from 'lucide-react';
const fmt=n=>'₦'+n.toLocaleString('en-NG'),PRICE=7000;
const wa=(q,note)=>'https://wa.me/2349012226065?text='+encodeURIComponent(`Hello Favorite FarmGirl! I’d like to order Fresh Ginger & Lemongrass Tea.\nPacks: ${q}\nSubtotal: ${fmt(q*PRICE)}${note?'\nNote: '+note:''}`);
const btn='inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 font-semibold transition hover:brightness-110';
const h2='font-serif text-4xl md:text-6xl leading-tight';
const WaIcon=()=><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.7" aria-hidden="true"><path d="M3 21l1.7-5A9 9 0 1 1 8 19.4z"/><path fill="#fff" stroke="none" d="M8.5 7.5c.5-.5 1.3-.4 1.6.3l.7 1.7-.7 1c.8 1.6 2 2.800 3.600 3.500l.9-.9 1.800.9c.2 1.300-1 2.200-2.200 2.100-3.100-.4-6.200-3.600-6.400-6.200 0-1 .2-1.800.7-2.400z"/></svg>;
const Stepper=({q,set})=><div className="flex items-center gap-4"><div className="flex items-center rounded-full border border-current">
<button aria-label="One pack fewer" className="p-3" onClick={()=>set(Math.max(1,q-1))}><Minus size={16}/></button><span className="w-8 text-center font-bold">{q}</span><button aria-label="One pack more" className="p-3" onClick={()=>set(Math.min(99,q+1))}><Plus size={16}/></button></div><output className="font-serif text-2xl">{fmt(q*PRICE)}</output></div>;

function Hero({open}){const r=useRef(),still=useReducedMotion();const {scrollYProgress:p}=useScroll({target:r,offset:['start start','end start']});const s=useTransform(p,[0,1],[1,1.08]);
return <section ref={r} className="max-w-6xl mx-auto px-5 py-14 md:min-h-[90vh] grid md:grid-cols-2 gap-10 items-center">
<div><div className="flex items-center gap-3 mb-6"><p className="font-bold tracking-widest text-[#245E2B]">STEEP THE HARVEST</p></div>
<h1 className="font-serif text-5xl md:text-7xl leading-[1.05]">Fresh Ginger &amp; Lemongrass Tea</h1><p className="mt-5 text-lg max-w-md">Real ginger, fragrant lemongrass and leaves from the farm, steeped slowly into a warm golden cup.</p>
<div className="mt-7 flex flex-wrap gap-3"><a href="#blends" className={btn+' bg-[#245E2B] text-white'}>Discover the Blend</a><button onClick={open} className={btn+' border-2 border-[#2B1D16]'}>Order Pack — ₦7,000</button></div></div>
<div><motion.img src="/images/pouch.webp" alt="Favorite FarmGirl Tea Time tea pouch" className="w-full max-w-sm mx-auto drop-shadow-2xl" style={{scale:still?1:s}}/></div></section>}

const bot=[['Fresh Ginger Root','Warm, peppery, with a bright bite.',Sprout],['Aromatic Lemongrass','Clean, lemony and softly grassy.',Wind],['Citrus Leaves','Zesty aroma with a green finish.',Citrus],['Natural Botanicals','Gentle herbal depth that rounds the cup.',Flower2]];
function Pour({p,still}){const c=x=>Math.max(0,Math.min(1,x));const tilt=c(p/.2)*40,flow=c((p-.18)/.1)*(1-c((p-.82)/.08)),fill=c((p-.25)/.6),hot=c((p-.3)/.2);
return <svg viewBox="0 0 400 350" className="w-full h-[44vh] max-h-[430px]" role="img" aria-label="A glass jug pouring hot tea into a coffee cup">
<defs><clipPath id="cup"><path d="M128 238H242L232 305Q228 322 210 322H160Q142 322 138 305Z"/></clipPath></defs>
<ellipse cx="185" cy="328" rx="100" ry="12" fill="#EAE1D1" stroke="#D49A2A" strokeWidth="2"/>
<path d="M240 250C285 245 280 302 233 298" fill="none" stroke="#2B1D16" strokeWidth="10"/>
<path d="M128 238H242L232 305Q228 322 210 322H160Q142 322 138 305Z" fill="#fff"/>
{flow>0&&<path d={`M190 111Q180 118 180 150V${312-fill*60}`} fill="none" stroke="#D49A2A" strokeWidth={7*flow} strokeLinecap="round"/>}
<g clipPath="url(#cup)"><rect x="120" y={322-fill*72} width="130" height="90" fill="#D49A2A"/></g>
<path d="M128 238H242L232 305Q228 322 210 322H160Q142 322 138 305Z" fill="none" stroke="#2B1D16" strokeWidth="4"/>
<g transform={`rotate(${-tilt} 190 110)`}><path d="M292 125C345 120 345 200 290 195" fill="none" stroke="#2B1D16" strokeWidth="9"/>
<path d="M190 110L212 102H292V205Q292 222 272 222H230Q210 222 210 205V128Z" fill="#fff" fillOpacity=".6"/>
<path d="M211 150H291V205Q291 221 272 221H230Q211 221 211 205Z" fill="#D49A2A" fillOpacity=".85"/>
<path d="M190 110L212 102H292V205Q292 222 272 222H230Q210 222 210 205V128Z" fill="none" stroke="#2B1D16" strokeWidth="4"/><rect x="220" y="90" width="64" height="12" rx="4" fill="#245E2B"/></g>
<g opacity={hot} fill="none" stroke="#a8998a" strokeWidth="6" strokeLinecap="round">{[145,208,230].map((x,i)=><motion.path key={x} d={`M${x} 232q-16 -18 0 -36t0 -36`} animate={still?{}:{y:[8,-28],opacity:[0,.9,0]}} transition={{duration:2.6,repeat:Infinity,delay:i*.7}}/>)}</g></svg>}

function Botanicals(){const r=useRef(),still=useReducedMotion();const {scrollYProgress}=useScroll({target:r,offset:['start start','end end']});const [p,setP]=useState(0);const [on,set]=useState(0);useMotionValueEvent(scrollYProgress,'change',v=>{setP(v);if(!still)set(Math.min(3,Math.floor(v*4)))});
return <section id="blends" ref={r} className={still?'py-16':'h-[220vh]'}><div className={(still?'':'sticky top-0 h-screen pt-16 ')+'flex flex-col justify-center px-4 max-w-3xl mx-auto'}>
<h2 className={h2+' text-center'}>Pure nature, unveiled</h2><Pour p={still?.75:p} still={still}/>
<div className="grid grid-cols-2 md:grid-cols-4 gap-2">{bot.map(([n,t,I],i)=><button key={n} aria-pressed={on===i} onClick={()=>set(i)} className={'flex items-center gap-2 text-left rounded-xl border p-2 text-sm font-bold transition-colors duration-300 '+(on===i?'bg-[#245E2B] text-white border-[#245E2B]':'bg-[#EAE1D1] border-[#D49A2A]')}><I size={18}/>{n}</button>)}</div>
<p aria-live="polite" className="mt-3 text-center font-serif text-lg">{bot[on][1]}</p></div></section>}

const rit=[['Morning Reset','5 min steep','A bright, light cup to start the day.',Sun],['Midday Calm','7 min steep','Pause between tasks with a rounder brew.',Coffee],['Evening Unwind','10 min steep','A deep, warming cup to close the day.',Moon]];
function Rituals(){const [a,set]=useState(1);return <section id="rituals" className="py-20 max-w-6xl mx-auto"><h2 className={h2+' px-5'}>Rituals for every hour</h2>
<div className="flex gap-4 overflow-x-auto snap-x px-5 py-8">{rit.map(([n,t,d,I],i)=><motion.button key={n} aria-pressed={a===i} onClick={()=>set(i)} animate={{y:a===i?-6:0}} className={'snap-center shrink-0 w-64 md:flex-1 text-left rounded-3xl p-6 border-2 '+(a===i?'bg-[#D49A2A] border-[#2B1D16]':'bg-[#EAE1D1] border-transparent')}><I size={32}/><h3 className="font-serif text-2xl mt-8">{n}</h3><p className="flex items-center gap-1 font-bold text-sm my-2"><Clock size={14}/>{t}</p><p>{d}</p></motion.button>)}</div></section>}

function App(){const [q,set]=useState(1),[m,setM]=useState(false),[note,setNote]=useState('');const open=()=>setM(true);
useEffect(()=>{const k=e=>e.key==='Escape'&&setM(false);addEventListener('keydown',k);return()=>removeEventListener('keydown',k)},[]);
return <MotionConfig reducedMotion="user"><header className="sticky top-0 z-40 bg-[#F6F0E4] border-b border-[#EAE1D1]" style={{top:'env(safe-area-inset-top,0px)'}}><div className="max-w-6xl mx-auto flex items-center justify-between gap-2 px-4 py-2">
<a href="#top" className="flex items-center gap-2"><img src="/images/logo.webp" alt="" className="w-12 h-12 rounded-full"/><span className="font-serif font-bold leading-tight text-sm">Favorite FarmGirl<br/>Tea Time</span></a>
<nav className="hidden md:flex gap-6 font-semibold"><a href="#blends">Our Blends</a><a href="#rituals">Tea Rituals</a></nav><a href="#shop" className={btn+' !px-4 !py-2 text-sm bg-[#245E2B] text-white'}>Shop Now</a></div></header>
<main id="top"><Hero open={open}/><Botanicals/><Rituals/>
<section id="shop" className="bg-[#245E2B] text-white px-5 py-20"><div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-10 items-center">
<img src="/images/pouch.webp" alt="Favorite FarmGirl Tea Time tea pouch" className="w-full max-w-sm mx-auto drop-shadow-2xl"/>
<div><h2 className={h2}>Shop &amp; steep</h2><p className="my-4 text-2xl font-bold">₦7,000 per pack</p><Stepper q={q} set={set}/><div className="mt-6 flex flex-col gap-3"><button onClick={open} className={btn+' bg-[#D49A2A] text-[#2B1D16]'}>Claim Pack</button><a href={wa(q)} target="_blank" rel="noopener" className={btn+' border-2 border-white'}>Order via WhatsApp</a></div></div></div></section></main>
<footer className="bg-[#2B1D16] text-[#F6F0E4] text-center pt-8 pb-28 px-4">Favorite FarmGirl Tea Time. <a className="underline" href="https://wa.me/2349012226065" target="_blank" rel="noopener">Contact us for more enquiries</a></footer>
<button onClick={open} aria-label="Order on WhatsApp" className="group fixed right-4 z-50 w-16 h-16 rounded-full bg-[#111111] flex items-center justify-center hover:ring-4 ring-[#D49A2A]" style={{bottom:'calc(1rem + env(safe-area-inset-bottom,0px))'}}><WaIcon/><span className="hidden group-hover:block group-focus-visible:block absolute right-20 whitespace-nowrap rounded bg-[#111] text-white text-sm px-3 py-1">Order on WhatsApp</span></button>
{m&&<div className="fixed inset-0 z-[60] bg-black/60 flex justify-end" onClick={()=>setM(false)}><div role="dialog" aria-modal="true" aria-label="Quick order" onClick={e=>e.stopPropagation()} className="w-full max-w-sm bg-[#F6F0E4] p-6 overflow-y-auto">
<button autoFocus aria-label="Close" onClick={()=>setM(false)} className="float-right p-2"><X/></button><h2 className="font-serif text-3xl mb-6 mt-8">Your order</h2><img src="/images/pouch.webp" alt="" className="w-32 mx-auto mb-4"/><Stepper q={q} set={set}/><label className="block mt-6 font-semibold">Note (optional)<textarea value={note} onChange={e=>setNote(e.target.value)} rows="3" placeholder="Delivery area or a request" className="mt-2 w-full rounded-xl border border-[#2B1D16]/40 p-3 bg-white font-normal"/></label>
<a href={wa(q,note)} target="_blank" rel="noopener" className={btn+' w-full mt-5 bg-[#245E2B] text-white'}>Send order on WhatsApp</a></div></div>}</MotionConfig>}
export default App;
