const express=require("express");
const app=express();
//we dont even need to require http and url module, express does it internally

app.get("/",(req,res)=>res.send("hii from homepage")) //just write app(instance of express).method name and inside brackets just give the path and the handler function, its as simple and easy as that using express


app.get("/about",(req,res)=>res.send(`hii ${req.query.name} from about page`)) //it internally download url package, import http, use url.parse everything internally, we just write the simple code

//it handles url.pathname, query parameters, everything internally
//just compare this code with index.js opf 4httpmethod, you will know evrything

app.listen(8003,()=>console.log("server made using express started"));
//same as like we use to do in using http module