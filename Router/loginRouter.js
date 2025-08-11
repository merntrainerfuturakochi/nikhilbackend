const { loginpages } = require('../Controller/loginController')

const router=require('express').Router()

router.post('/verify',loginpages)



module.exports=router