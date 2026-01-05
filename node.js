// const path=require('path')
// require('dotenv').config()
const express=require('express')
const app=express()
const PORT=8000
const mongoose=require('mongoose')
const cors=require('cors')




mongoose
  .connect('mongodb://127.0.0.1:27017/management')
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log("Connection error:", err))

app.use(express.urlencoded ({extended:false}))

app.use(express.json())

app.use(cors())

// app.use('/uploads', express.static(path.join(__dirname,'uploads')))

const items=require('./routes/userRoutes')

app.use('/api/items',items)



app.listen(PORT,()=>console.log(`server connected:${PORT}`))


