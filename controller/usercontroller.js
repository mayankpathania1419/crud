
const User = require('../models/user');
const bcrypt = require("bcrypt")
const jwt=require('jsonwebtoken')
const fs=require('fs')
// const path=require('path')



// const comparepassword=require( '../comparepassword/compare.js')


exports.getUser = async (req, res, next) => {
    try {
        const item = await User.find()
        return res.status(200).json({ success: true, data: item })
    }
    catch (error) {
        res.status(400).json({ success: false })
    }
}
exports.updateUser = async (req, res, next) => {
    try {
        const item = await User.findByIdAndUpdate(req.params.id, req.body, { new: true })
        res.status(200).json({ success: true, data: item })
    } catch (error) {
        res.status(200).json({ success: false })
    }
}

exports.deleteUser = async (req, res, next) => {
    try {
        const item = await User.findByIdAndDelete(req.params.id)
        res.status(200).json({ success: true, data: item })
    } catch (error) {
        res.status(400).json({ success: false })
    }
}

exports.createUser = async (req, res) => {


    try {

        const { Id,name, email, password, mobile, gender } = req.body

        const user = await User.findOne({ email })
        if (user) {
            return res.status(400).json({ success: false, "message": "email already exist" })
        }




        const salt = await bcrypt.genSalt(10)
        const hashedPassword = await bcrypt.hash(password, salt)

        // let photo=null
        // if(req.file){
        //     photo={
        //         filename:req.file.filename,
        //         path:req.file.path,
        //         size:req.file.size
        //     }
        // }
    



        const newUser = await User.create({
            Id,
            name,
            email,
            password: hashedPassword,
            mobile,
            gender
            
        })
        console.log(hashedPassword)

        return res.status(200).json({ success: true, newUser })



    } catch (error) {
        console.log(error)
        return res.status(400).json({ success: false, message: "unregister successfully" })
    }
}

exports.loginUser = async (req, res) => {

    const { email, password } = req.body
    console.log(req.body)


    try {
        
        const user = await User.findOne({ email })
        if (!user) {
            return res.status(400).json({ success: false })
        }

        const isMatch = await bcrypt.compare(password, user.password)
        if (!isMatch) {
            return res.status(400).json({ success: false, msg: "unsuccessful login" })
        }

        const token=jwt.sign({id:user._id,email:user.email},process.env.JWT_SECRET || 'mySuperSecretkeyToken532')
      

      return res.status(200).json({  success: true, msg: "successful login" ,token,role:user.role})
    }
    catch (error) { console.log("token is not generated",error) }
}

