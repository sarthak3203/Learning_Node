const express = require("express");
const users = require("./MOCK_DATA.json");
const fs = require("fs");

const app = express();
const PORT = 8006;

//Middlewares

app.use(express.urlencoded({ extended: false }));

app.use((req,res,next)=>{
  console.log("hello from mw 1");
  req.username="sarthak"; //we can change the req object like this also and this change will be available througout 
  next(); //use to send the req to the next function, if we dont use next then it will hold the req and no processing will happen
})


app.use((req,res,next)=>{
  console.log("hello from mw 2", req.username); //used the changes made to the req obj above

  //return res.send("Response sent from MW2"); //if we return res from here, then the req will not go forward and this response will only be sent to the user

  next(); //now this req will be sent further to the routes(as after this WM route is only there) for correct processing
})


app.use((req,res,next)=>{
  fs.appendFile("./log.txt", `\n${Date.now()}, ${req.method}, ${req.path}\n`, (err,data)=>{
    next();
  })
}) //this is the practical usecase of a MW, it can used to maintain the log of the request info like this



//ROUTES

app.get("/api/users", (req, res) => {
  return res.json(users);
});

app
  .route("/api/users/:id")
  .get((req, res) => {
    const id = Number(req.params.id);
    const user = users.find((user) => user.id === id);
    res.json(user);
  })
  .patch((req, res) => {
    const first_name = req.body.first_name;
    const user = users.find((u) => u.id == Number(req.params.id));
    user.first_name = first_name;
    fs.writeFile("./MOCK_DATA.json", JSON.stringify(users), (err, data) => {
      res.send(`changed the firstname of the user with id ${req.params.id}`);
    });
  })
  .delete((req, res) => {
    const index = users.findIndex((user) => user.id == Number(req.params.id));
    users.splice(index, 1);
    fs.writeFile("MOCK_DATA.json", JSON.stringify(users), (err, data) => {
      return res.send(`deleted the user with the userid ${req.params.id}`);
    });
  });

app.post("/api/users", (req, res) => {
  const user = req.body;
  users.push({ id: users.length + 1, ...user });
  fs.writeFile("./MOCK_DATA.json", JSON.stringify(users), (err) => {
    return res.send(`User entered with userID ${users.length}`);
  });
});

app.listen(PORT, () => console.log(`Server started at port: ${PORT}`));
