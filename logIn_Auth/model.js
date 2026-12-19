const mongoose=require('mongoose')
/**
 * consists of struture of User collection and required and creates user schema
 * 
 */
const UserSchema ={
    email:{
        required:true,
        type:String,
        unique:true
    },
    username:{
        type:String,
        required:true,
        unique:true,
    },
    password:{
        type:String,
        required:true,
    }
}

const User = mongoose.model("User",UserSchema);

module.exports = User;