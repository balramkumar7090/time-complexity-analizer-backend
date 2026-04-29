const express=require("express")
const dotenv=require("dotenv")
dotenv.config();
const cors=require("cors")
const connected=require("./config/db")
connected();
const userRoute=require("./router/user.Router")
const dashRoute=require("./router/analizer.Router")
const optimizeRoute=require("./router/optimize.Router")
const spaceRoute=require("./router/space.Router")
const graphRoute=require("./router/graph.Router")
const algoRoute=require("./router/algo.Router")
const paymentRoute=require("./router/payment.Router")
const aiRoute=require("./router/ai.Router");
const editorRoute=require("./router/editor.Router")


const app=express();
const port=process.env.PORT 


app.use(express.json())
app.use(cors())
app.use("/user",userRoute)
app.use("/code",dashRoute)
app.use("/optimize",optimizeRoute)
app.use("/spacecomplexity", spaceRoute)
app.use("/graph",graphRoute)
app.use("/algo",algoRoute)
app.use("/",paymentRoute)
app.use("/ai",aiRoute)
app.use("/editor",editorRoute)


app.get("/",(req,res)=>{
    res.send("server start")
})

app.listen(port,()=>{
    console.log(`server is running http://localhost:${port}`)
})