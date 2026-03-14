const Post = require("../models/Post");

exports.createPost = async(req,res)=>{
 const post = await Post.create({...req.body,authorId:req.user.id});
 res.json(post);
};

exports.getAll = async(req,res)=>{
 const posts = await Post.find().sort({createdAt:-1});
 res.json(posts);
};

exports.getOne = async(req,res)=>{
 const post = await Post.findById(req.params.id);
 res.json(post);
};

exports.getMyPosts = async(req,res)=>{
 const posts = await Post.find({authorId:req.user.id});
 res.json(posts);
};

exports.updatePost = async(req,res)=>{
 const post = await Post.findById(req.params.id);

 if(post.authorId !== req.user.id)
  return res.status(403).json("Not allowed");

 Object.assign(post,req.body);
 await post.save();

 res.json(post);
};

exports.deletePost = async(req,res)=>{
 const post = await Post.findById(req.params.id);

 if(post.authorId !== req.user.id)
  return res.status(403).json("Not allowed");

 await post.deleteOne();
 res.json("Deleted");
};

exports.addView = async(req,res)=>{
 const post = await Post.findById(req.params.id);
 post.views += 1;
 await post.save();
 res.json(post.views);
};

exports.toggleLike = async(req,res)=>{
 const post = await Post.findById(req.params.id);
 const userId = req.user.id;

 const index = post.likedUsers.indexOf(userId);

 if(index === -1){
  post.likes++;
  post.likedUsers.push(userId);
 }else{
  post.likes--;
  post.likedUsers.splice(index,1);
 }

 await post.save();
 res.json(post);
};