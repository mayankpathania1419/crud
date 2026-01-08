
const User = require('../models/user');
const Signup=require('../models/signup')
const Profile=require('../models/Profile')

const bcrypt = require("bcrypt")
const jwt=require('jsonwebtoken')
const fs=require('fs')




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

exports.createSignup = async (req, res) => {


    try {

        const { name, email, password, mobile, gender } = req.body
        
        console.log('hhhhhhhhh')
        const user = await User.findOne({ email })
        if (user) {
            return res.status(400).json({ success: false, "message": "email already exist" })
        }console.log('hhhhhhhhh2')

       
    
        const newUser = await Signup.create({
     
            name,
            email,
            mobile,
            gender,
           
          
            
        })
        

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


exports.createAdmin=async(req,res)=>{
    try{
        const { name, email, password, mobile, gender }= req.body

        const existingUser= await User.findOne({email});
        if(existingUser){
            return res.status(400).json({success:false, message:"email already exists"})
        }

        const salt=await bcrypt.genSalt(10)
        const hashedPassword= await bcrypt.hash(password,salt)

        const admin= await User.create({
            name,
            email,
            password:hashedPassword,
            mobile,
            gender,
            role: "admin"
        })
   


        res.status(201).json({
            success:true,
            message:"Admin created successfully",
            admin
        })
    }catch(error){
              res.status(500).json({success:false, error:error.message})                                     
    }

        }

exports.createProfile=async(req,res)=>{
    try{
        const {id,name,email,mobile,address}=req.body;
        console.log(req.body)
        const data=await Profile.create({
            id,
            name,
            email,
            mobile,
            address
            })

          res.status(201).json({
            success:true,
            message:"profile create successfully",data
          })
    }catch(error){
        res.status(500).json({success:false})
    }
}

exports.getProfile=async(req,res)=>{
    try{
    const profile=await Profile.find()
    res.status(200).json({success:true,data:profile}) 
    }catch(error){
        res.status(500).json({success:false})
    }
}

exports.updateProfile=async(req,res)=>{
    try{
        const profile=await Profile.findByIdAndUpdate(req.params.id,req.body,{new:true})
        res.status(200).json({success:true,message:"update successfully"})
    }catch(error){
        res.status(500).json({success:false})
    }
}

