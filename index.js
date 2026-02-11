import express from "express"
const app = express()

app.get("/",(req,res)=>{
 res.send("server running")
})

app.get("/new",(req,res)=>{
 const id=Math.random().toString(36).slice(2,10)
 res.json({mail:`${id}@example.com`})
})

app.listen(3000)
