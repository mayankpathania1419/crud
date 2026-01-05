const express=require('express')
const upload=require('../middleware/upload')

const {
    getUser,
    updateUser,
    deleteUser,
    createUser,
    loginUser
} = require('../controller/usercontroller')

const router = express.Router()

router
    .route('/')
    .get(getUser)
    .post(createUser)
   

router
     .route('/:id')
     .put(updateUser)
     .delete(deleteUser)

router 
      .route('/login')
      .post(loginUser)     

module.exports=router;

