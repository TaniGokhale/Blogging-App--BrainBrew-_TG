const mongoose = require("mongoose");

const postSchema = new mongoose.Schema({
 title:String,
 content:String,
 authorId:String,
 authorName:String,

 likes:{type:Number,default:0},
 views:{type:Number,default:0},
 likedUsers:[String]

},{timestamps:true});

module.exports = mongoose.model("Post",postSchema);