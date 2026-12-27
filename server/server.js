const express=require('express'),cors=require('cors'),mongoose=require('mongoose');
const app=express();
app.use(cors({origin:process.env.ORIGIN||'http://localhost:3000'}),express.json({limit:'10kb'}));
app.use('/api/workouts',require('./routes/workouts'));
app.get('/api/health',(q,r)=>r.json({ok:true}));
(async()=>{if(process.env.MONGODB_URI)await mongoose.connect(process.env.MONGODB_URI);app.listen(process.env.PORT||4000)})();
