const router=require('express').Router()
const { postDatas, getDatas, getSingleDatas, updateDatas } = require('../Controller/userController')

router.post('/postData',postDatas)

router.get('/getData',getDatas)

router.get('/singleData',getSingleDatas)

router.put('/updateDatabase/:id',updateDatas)

module.exports=router