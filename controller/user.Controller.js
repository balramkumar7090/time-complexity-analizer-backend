const User=require("../models/user.Model")
const bct=require("bcryptjs")
const web=require("jsonwebtoken")


const signup=async(req,res)=>{
    try {
        const{name,email,password}=req.body 
        if(!name||!email||!password){
            return res.status(404).json({message:"Data Not Found"})
        }
       
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(409).json({ message: "User already registered. Please login." });
    }
       

    const salt=await bct.genSalt(10)
    const hashPassword=await bct.hash(password,salt)
    
    const     user=new      User({
        name:name,
        email:email,
        password:hashPassword
    })

    await user.save();

    const token=await web.sign({id:user._id},process.env.JWT_SECRET,{expiresIn:"7d"})
    

    return res.status(201).json({message:"Signup Successfully",user:user,token})
        
    } catch (error) {
        console.log(error)
      return res.status(500).json({message:"Internal server error"})  
    }
}

const login=async(req,res)=>{
    try {
        const{email,password}=req.body 
        if(!email||!password){
            return res.status(404).json({message:"Data not found"})
        }

       const user = await User.findOne({ email });

 if (!user) {
      return res.status(404).json({ message: "User not found. Please signup first." });
    }


    const isMatch = await bct.compare(password, user.password);
        if(!isMatch){
            return res.status(404).json({message:"password is not match"})
        }
        const token=await web.sign({id:user._id},process.env.JWT_SECRET,{expiresIn:"7d"})
        

     return res.status(201).json({message:"Login successfully" ,token})
        
    } catch (error) {
           console.log(error)
         return res.status(500).json({message:"Internal server error"})  
    }
}

const getProfile = async (req, res) => {
  try {
    const userId = req.user.id;

    const user = await User.findById(userId).select("-password");

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    return res.status(200).json({
      message: "Profile fetched successfully",
      user,
    });

  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Server error" });
  }
};


module.exports={signup,login,getProfile}