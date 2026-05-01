const express = require("express");
const mongoose = require("mongoose");

const app = express();  
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/demo")
  .then(()=>console.log("DB Connected"))
  .catch(err=>console.log(err))

const User = mongoose.model({ 
   name:String,
   email:String,
   password:String
});

app.post("/registerUser",async(req,res)=>{
       const {name,email,password} = req.body;
       let user = await User.findOne({email});
      if(user) return res.send("User exists");

      const hash = new password();
      user =  new User({name , email , password:hash})
      res.send('register');

});

app.post("/login",async(req,res)=>{
  const {name , email,password} = req.body;
  const user = await User.findOne({email});
  if(!user) return res.send("Invalid");
});


app.post("/logout",(req,res)=>{
  res.send("Logout success");
});

app.listen(3000,()=>console.log("Server running"));

