const express = require("express");

const {connectMongoDb} = require("./connection");

const userRouter = require("./routes/user");

const {logReqRes}= require("./middlewares") //we dont need to write index.js filename coz index file is taken by default


const app = express();
const PORT = 8006;

//Connection

connectMongoDb("mongodb://127.0.0.1:27017/yt-app-01").then(()=>console.log("MongoDB started successfully"));
//always give db name after the address

//Middlewares

app.use(express.urlencoded({ extended: false }));
app.use(logReqRes("log.txt")); //this is our middleware, everything is inside function we are just calling it here

//Routes

app.use("/api/users",userRouter); //it will automatically remove /api/users before taking the req to routes, for example, is user requests localhost:8000/api/users/id, this function will remove the /api/user from the req and take it to /:id in the routes

//OR if any requests come from /api/user, use the userRouter written beside it



app.listen(PORT, () => console.log(`Server started at port: ${PORT}`));
