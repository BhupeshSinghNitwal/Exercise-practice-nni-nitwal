import {useEffect,useRef,useState} from 'react';
import {beep} from '../lib/store';
export default function Meditate({sound,onLog}){
  const [min,setMin]=useState(5),[left,setLeft]=useState(0),[run,setRun]=useState(false),audio=useRef();
  useEffect(()=>{if(!run)return;const end=Date.now()+left*1000;const t=setInterval(()=>setLeft(Math.max(0,Math.round((end-Date.now())/1000))),500);return()=>clearInterval(t)},[run]);
  useEffect(()=>{if(run&&left===0){setRun(false);onLog({name:'Meditation',reps:0,sec:min*60,cal:min});if(sound)beep(528,2)}},[left,run]);
  useEffect(()=>{if(!run||!sound)return;const c=new AudioContext(),g=c.createGain();g.gain.value=.04;g.connect(c.destination);
    [174,261,329].forEach(f=>{const o=c.createOscillator();o.frequency.value=f;o.connect(g);o.start()});return()=>c.close()},[run,sound]);
  return <div className="box text-center">
    <div className="my-6 flex justify-center"><div className={`h-48 w-48 rounded-full bg-gradient-to-br from-emerald-400 to-orange-300 ${run?'breathe':''}`}/></div>
    <p>Breathe in as the circle grows, out as it shrinks.</p>
    <p className="text-5xl font-bold">{Math.floor(left/60)}:{String(left%60).padStart(2,'0')}</p>
    <div className="mt-3 flex justify-center gap-2"><input aria-label="Minutes" type="number" min="1" max="120" className="in w-20" value={min} onChange={e=>setMin(Math.max(1,+e.target.value))}/>
      <button className="btn" onClick={()=>{if(!run&&!left)setLeft(min*60);setRun(!run)}}>{run?'Pause':left?'Resume':'Start'}</button>
      <button className="btn alt" onClick={()=>{setRun(false);setLeft(0)}}>Reset</button></div>
  </div>}
