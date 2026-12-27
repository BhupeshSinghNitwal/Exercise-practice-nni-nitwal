import fs from 'fs';
fs.cpSync('node_modules/@mediapipe/tasks-vision/wasm','public/wasm',{recursive:true});
fs.mkdirSync('public/models',{recursive:true});
if(!fs.existsSync('public/models/pose.task')){
  const r=await fetch('https://storage.googleapis.com/mediapipe-models/pose_landmarker/pose_landmarker_lite/float16/1/pose_landmarker_lite.task');
  if(!r.ok) throw new Error('Model download failed');
  fs.writeFileSync('public/models/pose.task',Buffer.from(await r.arrayBuffer()));
}
