const user = require("../model/userSchema");
const argon2 = require('argon2');
const postDatas=async(req,res)=>{
  try{
      console.log(req.body); 
      req.body.password = await argon2.hash(req.body.password);  
  const savedData=await user.create(req.body)
return  res.status(200).json("signup success")
  }catch(err){
 return res.status(500).json(err.message)
  }
}

const getDatas=async(req,res)=>{
        try{
const userData=await user.find()
return res.status(200).json(userData)
    }catch(err){
return res.status(500).json(err.message)
    }
}

const getSingleDatas=async(req,res)=>{
    try{
console.log(req.query.mobiless);
const singleData=await user.findOne({mobile:req.query.mobiless})
return res.status(200).json(singleData)
    }catch(err){
return res.status(500).json(err.message)
    }
}

const updateDatas=async(req,res)=>{
    try{
const updateInfo=await user.findByIdAndUpdate(req.params.id,{$set:req.body},{new:true})
return res.status(200).json(updateInfo)
    }catch(err){
return res.status(500).json(err.message)
    }
}


module.exports={postDatas,getDatas,getSingleDatas,updateDatas}

