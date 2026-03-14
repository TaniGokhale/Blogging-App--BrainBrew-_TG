const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const SECRET = "brainbrewsecret";

exports.signup = async(req,res)=>{
 const {name,email,password}=req.body;

 const exist = await User.findOne({email});
 if(exist) return res.json("Email already exists");

 const hash = await bcrypt.hash(password,10);

 const user = await User.create({name,email,password:hash});

 const token = jwt.sign({id:user._id},SECRET,{expiresIn:"7d"});

 res.json({token,user});
};

exports.login = async(req,res)=>{
 const {email,password}=req.body;

 const user = await User.findOne({email});
 if(!user) return res.json("User not found");

 const match = await bcrypt.compare(password,user.password);
 if(!match) return res.json("Wrong password");

 const token = jwt.sign({id:user._id},SECRET,{expiresIn:"7d"});

 res.json({token,user});
};
