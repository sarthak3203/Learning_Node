const express=require("express");
const URLrouter = require("./Routes/url")
const {connectDB}= require("./connection.js")
const URL = require("./Models/url.js")

const app=express();
const PORT=8008;

connectDB("mongodb://localhost:27017/short-url").then(()=>console.log("Connected to MongoDB"));

app.use(express.json()) //it will parse the incoming request into body, send req from postman from raw--> json

app.use("/url",URLrouter);


app.get("/:shortID",async (req,res)=>{
    const shortid=req.params.shortID;
    const entry = await URL.findOneAndUpdate({
        shortID:shortid
    },{$push: {
        visitHistory: {
            timestamp: Date.now(),
        }
    }})
    res.redirect(entry.redirectURL)

})


app.listen(PORT, ()=>{console.log("Server started at: ",PORT)})