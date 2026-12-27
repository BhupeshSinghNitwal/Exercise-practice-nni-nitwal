const {Schema,model}=require('mongoose');
module.exports=model('Workout',new Schema({deviceId:{type:String,index:true},name:String,date:String,reps:Number,sec:Number,cal:Number},{timestamps:true}));
