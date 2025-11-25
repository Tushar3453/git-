const express=require('express');
const mongoose=require('mongoose');
const app=express();
const port=3000;

app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use("/api/blogs",require("./routes/blog.router"))
app.use("/api/users",require("./routes/user.router.js"))

app.get("/",(req,res)=>{
    res.json({message:"ok"})
})

mongoose.connect("mongod://127.0.0.1:271017/test")
.then(()=>console.log("db connected"))

app.listen(port,()=>{
    console.log("server started");
})