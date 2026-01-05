const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
    Id:{
        type:Number
    },
    name: {
        type: String,
        
    },
    email: {
        type: String,
      
    },
    password: {
    type: String, 
    required:true  // <-- FIXED

    
    },
    mobile: {
        type: Number
    },
    gender: {
        type: String,
        enum: ["Male", "Female"]
    }
    
    
});

module.exports = mongoose.model("User", UserSchema);
