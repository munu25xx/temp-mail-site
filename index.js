import express from "express"
const app = express()

app.get("/",(req,res)=>{
res.send(`
<!DOCTYPE html>
<html>
<head>
<title>捨てメアド</title>
<style>
body{font-family:sans-serif;text-align:center;margin-top:80px;background:#f5f7fb}
button{padding:12px 20px;font-size:18px;border:none;border-radius:8px;background:#4f7cff;color:white;cursor:pointer}
#mail{margin-top:20px;font-size:20px;font-weight:bold}
</style>
</head>
<body>

<h1>捨てメアド生成</h1>

<button onclick="gen()">生成する</button>

<div id="mail"></div>

<script>
async function gen(){
 const res=await fetch("/new")
 const data=await res.json()
 document.getElementById("mail").textContent=data.mail
}
</script>

</body>
</html>
`)
})

app.get("/new",(req,res)=>{
 const id=Math.random().toString(36).slice(2,10)
 res.json({mail:\`\${id}@example.com\`})
})

app.listen(3000)
