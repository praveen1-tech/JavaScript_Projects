const mongoose=require('mongoose')
const connectoDB=async ()=>{
    try {
        await mongoose.connect(
            "mongodb://127.0.0.1:27017/loginAuth"
        );
        console.log("connected to database successfully");
    } catch (error) {
        console.log("failed to connect DB"+error);
        process.exit(1);
    }
}

module.exports = connectoDB