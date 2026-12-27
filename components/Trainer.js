import {useEffect,useRef,useState} from 'react';
import {beep,say} from '../lib/store';
const ang=(a,b,c)=>{let d=Math.abs(Math.atan2(c.y-b.y,c.x-b.x)-Math.atan2(a.y-b.y,a.x-b.x))*180/Math.PI;return d>180?360-d:d};
const fresh=()=>({reps:0,hold:0,sec:0,good:0,total:0,down:false,clean:true,last:0,spoke:0,state:null});
export default function Trainer({sound,onLog}){
  const video=useRef(),canvas=useRef(),model=useRef(),raf=useRef(),s=useRef(fresh()),mode=useRef('Squat'),snd=useRef(sound),job=useRef(0);
  const [ex,setEx]=useState('Squat'),[status,setStatus]=useState('off'),[ui,setUi]=useState({msg:'Choose an exercise, then press Start.',ok:true});
  snd.current=sound;
  const feedback=(ok,msg,force)=>{const v=s.current,now=Date.now();
    if(force||v.state!==ok&&now-v.spoke>1500||!ok&&now-v.spoke>4000){v.spoke=now;v.state=ok;if(snd.current){beep(ok?880:220);say(msg)}}
    setUi({ok,msg,...v})};
  function analyse(lm,w,h,dt){
    const v=s.current,m=mode.current,left=lm[11].visibility+lm[23].visibility>lm[12].visibility+lm[24].visibility,o=left?0:1;
    const p=i=>({x:lm[i+o].x*w,y:lm[i+o].y*h,v:lm[i+o].visibility});
    const sh=p(11),el=p(13),wr=p(15),hip=p(23),kn=p(25),an=p(27);
    const need=m==='Squat'?[sh,hip,kn,an]:[sh,el,wr,hip,an];
    if(need.some(q=>q.v<.5))return setUi({ok:false,msg:'Step back so your whole body is visible, side-on.',...v});
    const flat=Math.abs(sh.x-an.x)>Math.abs(sh.y-an.y),line=ang(sh,hip,an);
    let ok,fix,depth,top;
    if(m==='Squat'){const lean=Math.atan2(Math.abs(sh.x-hip.x),hip.y-sh.y)*180/Math.PI,k=ang(hip,kn,an);ok=lean<50;fix='Keep your chest up.';depth=k<105;top=k>160}
    else{ok=flat&&line>160;fix=!flat?'Get into a horizontal position.':hip.y>(sh.y+an.y)/2?'Lift your hips.':'Lower your hips.';const e=ang(sh,el,wr);depth=e<95;top=e>155}
    v.total++;if(ok)v.good++;
    if(m==='Plank'){if(ok)v.hold+=dt;return feedback(ok,ok?'Great posture, hold it!':fix)}
    if(!ok)v.clean=false;
    if(depth)v.down=true;
    if(v.down&&top){v.down=false;const good=v.clean;v.clean=true;
      if(good){v.reps++;return feedback(true,`Great job! Rep ${v.reps}.`,true)}
      return feedback(false,'Rep not counted. '+fix,true)}
    feedback(ok,ok?'Good posture.':fix);
  }
  function loop(draw){const v=s.current,el=video.current,c=canvas.current,now=performance.now(),dt=Math.min((now-v.last)/1000,.5);v.last=now;v.sec+=dt;
    if(el.readyState>1){c.width=el.videoWidth;c.height=el.videoHeight;const g=c.getContext('2d'),lm=model.current.detectForVideo(el,now).landmarks[0];
      if(lm){const d=new draw.D(g);d.drawConnectors(lm,draw.L,{color:v.state===false?'#ef4444':'#22c55e',lineWidth:4});d.drawLandmarks(lm,{color:'#f97316',radius:3});analyse(lm,c.width,c.height,dt)}
      else setUi({ok:false,msg:'No body detected. Move into the frame.',...v})}
    raf.current=requestAnimationFrame(()=>loop(draw))}
  async function start(){
    const id=++job.current;setStatus('loading');beep(660,.1);
    try{
      const mp=await import('@mediapipe/tasks-vision');
      if(!model.current){const files=await mp.FilesetResolver.forVisionTasks('/wasm');model.current=await mp.PoseLandmarker.createFromOptions(files,{baseOptions:{modelAssetPath:'/models/pose.task'},runningMode:'VIDEO',numPoses:1})}
      if(!video.current.srcObject){const stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:'user'},audio:false});
        if(id!==job.current)return stream.getTracks().forEach(t=>t.stop());video.current.srcObject=stream}
      await video.current.play();if(id!==job.current)return;
      s.current.last=performance.now();setStatus('on');loop({D:mp.DrawingUtils,L:mp.PoseLandmarker.POSE_CONNECTIONS});
    }catch(e){setStatus('off');setUi({ok:false,msg:e.name==='NotAllowedError'?'Camera blocked. Allow camera access in your browser settings.':'Could not start the camera or pose model. Use HTTPS or localhost and run npm install.'})}
  }
  const pause=()=>{cancelAnimationFrame(raf.current);video.current.pause();setStatus('paused')};
  const cal=v=>(mode.current==='Plank'?(v.hold||0)*.06:(v.reps||0)*.34);
  function stop(){job.current++;cancelAnimationFrame(raf.current);const el=video.current;el?.srcObject?.getTracks().forEach(t=>t.stop());if(el)el.srcObject=null;
    const v=s.current;if(v.reps||v.hold>1)onLog({name:mode.current,reps:v.reps,sec:Math.round(v.sec),cal:+cal(v).toFixed(1)});s.current=fresh();setStatus('off')}
  useEffect(()=>stop,[]);
  const acc=ui.total?Math.round(ui.good/ui.total*100):0;
  return <div className="space-y-3">
    <div className="flex flex-wrap gap-2">
      <select className="in" value={ex} disabled={status!=='off'} onChange={e=>{setEx(e.target.value);mode.current=e.target.value}}>{['Squat','Push-up','Plank'].map(x=><option key={x} className="text-black">{x}</option>)}</select>
      {status!=='on'&&<button className="btn" disabled={status==='loading'} onClick={start}>{status==='loading'?'Loading…':status==='paused'?'Resume':'Start'}</button>}
      {status==='on'&&<button className="btn alt" onClick={pause}>Pause</button>}
      <button className="btn alt" onClick={()=>{stop();setUi({ok:true,msg:'Session saved if any reps or hold were recorded.'})}}>Stop</button>
    </div>
    <p role="status" className={`rounded-xl p-3 font-semibold text-white ${ui.ok?'bg-emerald-600':'bg-red-600'}`}>{ui.msg}</p>
    <div className="relative mx-auto max-w-2xl overflow-hidden rounded-2xl bg-black -scale-x-100">
      <video ref={video} playsInline muted className="w-full"/><canvas ref={canvas} className="absolute inset-0 h-full w-full"/></div>
    <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">{[[ex==='Plank'?'Hold (s)':'Reps',ex==='Plank'?Math.floor(ui.hold||0):ui.reps||0],['Accuracy',acc+'%'],['Time (s)',Math.floor(ui.sec||0)],['Calories (est.)',cal(ui).toFixed(1)]].map(([a,b])=><div key={a} className="box"><div className="text-2xl font-bold">{b}</div>{a}</div>)}</div>
    <p className="text-sm">Video is processed on this device and never uploaded. Place the camera so it sees you from the side.</p>
  </div>}
