import mongoose,{Schema,Document} from "mongoose";


export interface ISetting extends Document{


questionLimit:number;

examTime:number;

passingMark:number;

random:boolean;


}



const SettingSchema=new Schema<ISetting>({


questionLimit:{
type:Number,
default:30
},


examTime:{
type:Number,
default:30
},


passingMark:{
type:Number,
default:33
},


random:{
type:Boolean,
default:true
}


},
{
timestamps:true
}

);



export default mongoose.models.Setting ||
mongoose.model<ISetting>("Setting",SettingSchema);