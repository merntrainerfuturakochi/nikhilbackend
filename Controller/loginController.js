const user = require("../model/userSchema")
const argon2 = require('argon2');
const jwt=require('jsonwebtoken')
require('dotenv').config()
const loginpages=async(req,res)=>{
try{
const findEmail=await user.findOne({email:req.body.email})
console.log("findemail",findEmail);
if(!findEmail){
    return res.status(401).json("Invalid email")
}
 if (await argon2.verify(findEmail.password, req.body.password)) {
    const token=await jwt.sign({id:findEmail._id},process.env.jwtSeckey,{expiresIn:"1d"})
   return res.status(200).json({message:"success",Info:{token,id:findEmail._id}})
  } else {
    return res.status(401).json("email and password did'nt match")
  }

}catch(err){
return res.status(500).json(err.message)
}
}

module.exports={loginpages}