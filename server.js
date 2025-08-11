const express=require('express')
const app=express()
const mongoose=require('mongoose')
const dotenv=require('dotenv')
const userRouter=require('./Router/userRouter')
const loginRouter=require('./Router/loginRouter')
const cors=require('cors')
dotenv.config()
app.use(cors())
mongoose.connect(process.env.mongoUrl).then(()=>{
    console.log("data base are connected");   
}).catch((err)=>{
    console.log(err.message);  
})
app.use(express.json())
app.use('/api',userRouter)
app.use('/login',loginRouter)

app.listen(3000,()=>{
    console.log("port is connected");
    
})