const mongoose=require("mongoose")


const connected=async()=>{
   try {
     await mongoose.connect(process.env.MONGO_URL)
     console.log("DB is connected🔼")
    
   } catch (error) {
     console.log("DB is not connected❌")
   }
}

module.exports=connected;