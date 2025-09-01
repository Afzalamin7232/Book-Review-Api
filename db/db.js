const mongoose=require("mongoose")

async function dbConnect(){
    //console.log(process.env.MONGODB_URI)
    await mongoose.connect(process.env.MONGODB_URI)
    .then(()=>{
        console.log("Database connection Successfull")
    })
    .catch((err)=>{
        console.log(err)
        console.log("Database Connection failed")
    })
}

module.exports=dbConnect;