const express=require("express");
const URLrouter = require("./Routes/url")
const {connectDB}= require("./connection.js")
const URL = require("./Models/url.js")
const path=require("path") //built-in module used to tell express that where are our views or any file/folder stored
const staticRouter = require("./Routes/staticRouter.js")

const app=express();
const PORT=8008;

connectDB("mongodb://localhost:27017/short-url").then(()=>console.log("Connected to MongoDB"));

app.set("view engine","ejs"); //told express that i need to use a view engine for server side rendering and that engine name is given, ejs in our case
//we will create a view folder and in that we will create .ejs files for server side rendering
//ejs files are like html only, we can write plain html inside ejs files

app.set("views",path.resolve("./views"));
//told express that all my views or ejs files are inside the views folder

app.use(express.json()) //parse the json data given to it

app.use(express.urlencoded({extended: false})) //this parse our form data which we are sending throug the UI

app.use("/url",URLrouter);
app.use("/",staticRouter); //if anything starts with /, use staticRouter, this is bullshit

app.get("/test", async (req,res)=>{
    const allUrls = await URL.find({});
    res.render("home",{
        url:allUrls,
    }); //told him to render home.ejs file, and gave allurls as parameter so that home.ejs can use it to display urls
})


app.get("/url/:shortID",async (req,res)=>{
    const shortid=req.params.shortID;
    const entry = await URL.findOneAndUpdate({ //if anybody goes to a shortid, find that shortid in the db and update or add the timestamps in visitHistory with the current date and time
        shortID:shortid
    },{$push: {
        visitHistory: {
            timestamp: Date.now(),
        }
    }})
    res.redirect(entry.redirectURL) //take the redirectURL from the db and redirect or open that link

})


app.listen(PORT, ()=>{console.log("Server started at: ",PORT)})