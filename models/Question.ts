import mongoose,{Schema,Document} from "mongoose";


export interface IQuestion extends Document{


question:string;

options:string[];

answer:number;

category:string;

difficulty:string;

}



const QuestionSchema=new Schema<IQuestion>({

question:{
type:String,
required:true
},


options:{
type:[String],
required:true
},


answer:{
type:Number,
required:true
},


category:{
type:String,
default:"General"
},


difficulty:{
type:String,
default:"Medium"
}



},
{
timestamps:true
}

);


export default mongoose.models.Question ||
mongoose.model<IQuestion>("Question",QuestionSchema);