const express = require("express");
const fs = require("fs");
const mongoose = require("mongoose"); //use to require the mongoose package to work  with mongob
const { type } = require("os");
const { timeStamp } = require("console");

const app = express();
const PORT = 8006;

//CONNECTION

mongoose
  .connect("mongodb://127.0.0.1:27017/yt-app-01") //enter the mongosh url and the database name, this returns a promise
  .then(() => console.log("MongoDB connected successfully")) //if promise returned successfully print this
  .catch((err) => console.log("MongoDB Error", err)); //else if there is any error returned then print this

//SCHEMA

const userSchema = new mongoose.Schema({
  //creating a new schema
  firstName: {
    type: String,
    required: true, //this means firstName is mandatory
  },
  lastName: {
    type: String,
  },
  email: {
    type: String,
    required: true,
    unique: true, //this means only unique email id should be added in the database
  },
  jobTitle: {
    type: String,
  },
  gender: {
    type: String,
  },
}, {timestamps:true}); //this  tells us about the time when the user was created and last updated

//Model

const User = mongoose.model("user", userSchema); //to create a model we need to pass the model name and the schema in mongoose.model
//now this is the model, using this User we can interact with our mongodb that is perfomr CRUD operations

//MIDDLEWARES

app.use(express.urlencoded({ extended: false }));

app.use((req, res, next) => {
  req.username = "sarthak";
  next();
});

app.use((req, res, next) => {
  next();
});

app.use((req, res, next) => {
  fs.appendFile(
    "./log.txt",
    `\n${Date.now()}, ${req.method}, ${req.path}\n`,
    (err, data) => {
      next();
    }
  );
});

//ROUTES


app.get("/users", async (req,res)=>{ //using async coz its non blocking request
  const allDBUsers = await User.find({}); //database query on the the model User to find and list all the users 
  const html = `
  <ul>
  ${allDBUsers.map((user)=>`<li>${user.firstName} - ${user.email}</li>`).join("")}
  </ul> 
  ` 
  //takes out firstname and email of every user and show it as list item in unorder list
  res.send(html); //use to send html file directly, known as server side rendering and it is very fast
}

)

app.get("/api/users", async (req, res) => {
  const allDBUsers = await User.find({}); //await means the above function is returning the promise and ill wait until i get the response then only ill perform by further tasks like user.find, etc
  return res.json(allDBUsers);
});

app
  .route("/api/users/:id")
  .get(async (req, res) => {
    const user = await User.findById(req.params.id) //find the user by id (builtin func in mongodb) and return
    res.json(user);
  })
  .patch(async ( req, res) => {
    await User.findByIdAndUpdate(req.params.id, {lastName:"Vasist"}); //this function takes the id to update and then what to update as a parameter
    res.send("success");
  })
  .delete(async (req, res) => {
    await User.findByIdAndDelete(req.params.id); //find and delete the user using inbuilt function
      return res.send(`deleted the user with the userid ${req.params.id}`);
    });
  

app.post("/api/users", async (req, res) => {
  const body = req.body;
  if( !body || !body.first_name || !body.last_name || !body.email || !body.gender || !body.job_title){
    return res.status(400); //it means any data is missing
  }
  const user = await User.create({ //creates the user in the data base with the following.
    firstName:body.first_name,
    lastName:body.last_name,
    email:body.email,
    gender:body.gender,
    jobTitle:body.job_title

  })
  return res.status(201).send("user created");
  

});

app.listen(PORT, () => console.log(`Server started at port: ${PORT}`));
