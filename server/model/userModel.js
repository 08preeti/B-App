const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
    },
    mobile: {
      type: String,
    },
   address:{
    type:String,
   },
   image:{
    type:String
   }
  },
  { timestamps: true },
);

const User = mongoose.model("User", userSchema);
module.exports = User; 
