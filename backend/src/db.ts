import mongoose,{model, Schema} from "mongoose";

mongoose.connect("mongodb+srv://TimeWalker:Nisshchaya4%40@cluster0.41blq.mongodb.net/brainly")


const UserSchema = new Schema({
    username: {type: String, unique:true},
    password: String
})

export const UserModel = model( "User",UserSchema);

const ContentSchema = new Schema({
    title: String,
    link: String,
    tags: [{type: mongoose.Types.ObjectId, ref:'Tag'}],
    userId: {type: mongoose.Types.ObjectId, ref:'User', required:true},
    type:String
})

export const ContentModel = model("Content",ContentSchema);

const LinkSchema = new Schema({
    hash: String,
    userId: {type: mongoose.Types.ObjectId, ref:'User', required:true, unique:true}
})

export const LinkModel = model("Link",LinkSchema);  