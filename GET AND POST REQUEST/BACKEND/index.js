const express=require("express")
const app=express()
const port=3000;

app.get("/register",(req,res)=>{
    let {user,password}=req.query
    res.send(`GET Response.Welcome ${user}`)
})

app.post("/register",(req,res)=>{
    res.send("POST Response")
})

app.listen(port,()=>{
    console.log(`listening to port${port}`)
})