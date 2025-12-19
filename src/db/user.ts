import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    username:{type:String, required:true},
    email:{type:String,required:true},
    authentication:{
        password:{type:String,required:true,select:false},
        salt:{type:String,select:false},
        sessionToken:{type:String,select:false}
    }
});

export const usermodel = mongoose.model("User",userSchema);

export const getUsers = ()=> usermodel.find();

export const findEmail = (email:string) => usermodel.findOne({email})

export const getUserSessionToken = (sessionToken:string) => usermodel.findOne({
    'authentication.sessionToken' : sessionToken
});

export const getUserById = (Id:string) => usermodel.findById({Id})

export const createUser = (Values:Record<string,any>) => new usermodel(Values)
    .save().then((user)=>user.toObject())

export const deleteTheId = (id:string) => usermodel.findByIdAndDelete({_id:id})

export const updateuserById = (id:string,Values:Record<string,any>) => usermodel.findByIdAndUpdate(id,Values)