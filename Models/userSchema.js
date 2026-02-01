const mongoose = require('mongoose');
const productSchema = new mongoose.Schema(
  {
    name: {
        type: String,
        required: [true, "Product name is required"],
    },
    email: {
        type: String,
        required: [true, "User email is required"],     
    },
    password: {
        type: String,   
        required: [true, "User password is required"],
    },
    role: { 
        type: String,
        enum: ['admin', 'user'],
        default: 'user',    
    },
  },
  { timestamps: true },
);
module.exports = mongoose.model("User", productSchema);