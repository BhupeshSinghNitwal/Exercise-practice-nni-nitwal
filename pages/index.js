import {useCallback,useEffect,useState} from 'react';
import Trainer from '../components/Trainer';
import Meditate from '../components/Meditate';
import {exercises,tips,diet} from '../lib/data';
import {load,save,today,empty,beep,say} from '../lib/store';
const API=process.env.NEXT_PUBLIC_API_URL;
export default function Home(){
  const [db,setDb]=useState(empty),[ready,setReady]=useState(false),[tab,setTab]=useState('Dashboard'),[q,setQ]=useState(''),[cat,setCat]=useState('All'),[note,setNote]=useState('');
  useEffect(()=>{const d=load();d.id=d.id||Math.random().toString(36).slice(2)+Date.now().toString(36);setDb(d);setReady(true)},[]);
  useEffect(()=>{if(!ready)return;save(db);document.documentElement.classList.toggle('dark',db.dark)},[db,ready]);
  const patch=p=>setDb(d=>({...d,...p}));
  const log=useCallback(x=>{const entry={...x,date:today()};setDb(d=>({...d,logs:[...d.logs,entry]}));setNote(`Well done! ${x.name} saved.`);
    if(API)fetch(API+'/api/workouts',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...entry,deviceId:load().id})}).catch(()=>{})},[]);
  useEffect(()=>{let last='';const t=setInterval(()=>{const now=new Date().toTimeString().slice(0,5),key=today()+now;if(key===last)return;last=key;
    db.reminders.filter(r=>r.time===now).forEach(r=>{const m='Reminder: '+r.label;setNote(m);if(db.sound){beep(700,1);say(m)}
      if(window.Notification?.permission==='granted')navigator.serviceWorker?.getRegistration().then(g=>g?g.showNotification('YogaFit Pro',{body:m}):new Notification(m))})},10000);return()=>clearInterval(t)},[db.reminders,db.sound]);
  const days=new Set(db.logs.map(l=>l.date));
  let streak=0;for(let i=days.has(today())?0:-1;days.has(today(i));i--)streak++;
  const week=[-6,-5,-4,-3,-2,-1,0].map(i=>{const d=today(i);return {d,min:db.logs.filter(l=>l.date===d).reduce((a,l)=>a+l.sec/60,0)}});
  const max=Math.max(10,...week.map(w=>w.min));
  const all=[...db.custom,...exercises];
  const day=new Date().getDate();
  const submit=fn=>e=>{e.preventDefault();fn(Object.fromEntries(new FormData(e.target)));e.target.reset()};
  return <main className="mx-auto max-w-5xl space-y-4 p-4">
    <header className="flex flex-wrap items-center justify-between gap-2"><h1 className="text-3xl font-extrabold text-emerald-600">YogaFit Pro</h1>
      <div className="flex gap-2"><button className="btn" onClick={()=>patch({dark:!db.dark})}>{db.dark?'Light mode':'Dark mode'}</button><button className="btn alt" onClick={()=>patch({sound:!db.sound})}>Sound {db.sound?'on':'off'}</button></div></header>
    <nav className="flex gap-2 overflow-x-auto border-b-4 border-orange-400 pb-2">{['Dashboard','Exercises','AI Trainer','Meditate','21 Days','Reminders','About'].map(t=><button key={t} onClick={()=>setTab(t)} className={`whitespace-nowrap rounded-full px-3 py-1 ${tab===t?'bg-emerald-600 text-white':''}`}>{t}</button>)}</nav>
    {note&&<button className="w-full rounded-xl bg-orange-500 p-3 text-white" onClick={()=>setNote('')}>{note} (tap to dismiss)</button>}
    {tab==='Dashboard'&&<>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">{[['Day streak',streak],['Days attended',days.size],['Sessions',db.logs.length],['Calories (est.)',Math.round(db.logs.reduce((a,l)=>a+l.cal,0))]].map(([a,b])=><div key={a} className="box"><div className="text-3xl font-bold text-orange-500">{b}</div>{a}</div>)}</div>
      <section className="box"><h2 className="font-bold">Minutes this week</h2><div className="flex h-40 items-end gap-2">{week.map(w=><div key={w.d} className="flex h-full flex-1 flex-col justify-end text-center text-xs">{Math.round(w.min)}<div className="rounded-t bg-emerald-500" style={{height:w.min/max*75+'%'}}/>{w.d.slice(5)}</div>)}</div></section>
      <section className="box"><h2 className="font-bold">Attendance, last 28 days</h2><div className="grid grid-cols-7 gap-1">{Array.from({length:28},(_,i)=>today(i-27)).map(d=><div key={d} title={d} className={`rounded p-1 text-center text-xs ${days.has(d)?'bg-emerald-600 text-white':'bg-emerald-100 text-emerald-900'}`}>{d.slice(8)}</div>)}</div></section>
      <section className="box"><h2 className="font-bold">History</h2>{db.logs.slice(-8).reverse().map((l,i)=><p key={i}>{l.date}: {l.name}, {l.reps?l.reps+' reps, ':''}{Math.ceil(l.sec/60)} min</p>)}{!db.logs.length&&<p>Finish an exercise to see it here.</p>}</section>
      <section className="box"><p><b>Health tip:</b> {tips[day%tips.length]}</p><p><b>Diet tip:</b> {diet[day%diet.length]}</p></section></>}
    {tab==='Exercises'&&<>
      <div className="flex flex-wrap gap-2"><input className="in" placeholder="Search exercises" value={q} onChange={e=>setQ(e.target.value)}/><select className="in" value={cat} onChange={e=>setCat(e.target.value)}>{['All',...new Set(all.map(x=>x.cat))].map(c=><option className="text-black" key={c}>{c}</option>)}</select></div>
      <form className="flex flex-wrap gap-2" onSubmit={submit(f=>patch({custom:[{name:f.name,min:+f.min,cat:'My exercises',level:'Custom',benefit:'Your own routine',steps:[f.steps||'Follow your plan']},...db.custom]}))}>
        <input name="name" required className="in" placeholder="Add your exercise"/><input name="min" type="number" min="1" required className="in w-24" placeholder="Minutes"/><input name="steps" className="in" placeholder="Steps"/><button className="btn">Add</button></form>
      <div className="grid gap-3 sm:grid-cols-2">{all.filter(x=>(cat==='All'||x.cat===cat)&&x.name.toLowerCase().includes(q.toLowerCase())).map((x,i)=><details key={x.name+i} className="box"><summary className="cursor-pointer font-bold">{x.name} <span className="text-sm font-normal text-orange-500">{x.level}, {x.min} min</span></summary>
        <p>{x.benefit}</p><ol className="list-decimal pl-5">{x.steps.map((s,j)=><li key={j}>{s}</li>)}</ol>
        <a className="block underline" target="_blank" rel="noreferrer" href={'https://www.youtube.com/results?search_query='+encodeURIComponent(x.name+' tutorial')}>Find video demos (needs internet)</a>
        <button className="btn mt-2" onClick={()=>log({name:x.name,reps:0,sec:x.min*60,cal:x.min*(x.cat==='Strength'?6:x.cat==='Yoga'?3:1.5)})}>Mark as done</button></details>)}</div></>}
    {tab==='AI Trainer'&&<Trainer sound={db.sound} onLog={log}/>}
    <div hidden={tab!=='Meditate'}><Meditate sound={db.sound} onLog={log}/></div>
    {tab==='21 Days'&&<section className="box"><h2 className="font-bold">21-day challenge</h2><p>Complete at least one session each day.</p>
      {!db.start?<button className="btn" onClick={()=>patch({start:today()})}>Start challenge</button>:<><div className="my-3 grid grid-cols-3 gap-2 sm:grid-cols-7">{Array.from({length:21},(_,i)=>{const d=today(i,db.start);return <div key={i} className={`rounded-xl p-2 text-center ${days.has(d)?'bg-emerald-600 text-white':d<today()?'bg-red-100 text-red-800':'box'}`}>Day {i+1}<br/>{days.has(d)?'Done':d<today()?'Missed':d===today()?'Today':'Ahead'}</div>})}</div><button className="btn alt" onClick={()=>patch({start:today()})}>Restart from today</button></>}</section>}
    {tab==='Reminders'&&<section className="box space-y-2"><form className="flex flex-wrap gap-2" onSubmit={submit(f=>{window.Notification?.requestPermission();patch({reminders:[...db.reminders,f]})})}>
        <input type="time" name="time" required className="in"/><input name="label" required className="in" placeholder="Meditation or exercise"/><button className="btn">Add reminder</button></form>
      {db.reminders.map((r,i)=><p key={i}>{r.time} {r.label} <button className="underline" onClick={()=>patch({reminders:db.reminders.filter((_,j)=>j!==i)})}>Remove</button></p>)}<p className="text-sm">Reminders repeat daily while the app is open.</p></section>}
    {tab==='About'&&<section className="box space-y-2"><p className="text-xl font-bold">Developed by Bhupesh Nitwal</p><p>No account needed. Your records stay in this browser.</p>
      <a className="underline" target="_blank" rel="noreferrer" href="https://x.com/hashtag/YogaFitPro">#YogaFitPro on X</a><p className="text-sm">General fitness guidance only, not medical advice.</p></section>}
  </main>}
