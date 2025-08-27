const express = require("express");
const users = require("./MOCK_DATA.json");
const fs=require("fs");

const app = express();
const PORT = 8006;

app.use(express.urlencoded({extended:false})); //this is express middleware refer to notes or folder8
//in postman, send the  data thrpugh body-->urlencoded only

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
    const first_name= req.body.first_name; //takes the first_name passed by the user using patch req into the first_name variable
    const user=users.find((u)=>u.id==Number(req.params.id)); //finds the user with the id mentioned in the req
    user.first_name=first_name; //changes and assign the new first_name to the founded user
    fs.writeFile("./MOCK_DATA.json", JSON.stringify(users),(err,data)=>{
        res.send(`changed the firstname of the user with id ${req.params.id}`);
    })
  })
  .delete((req, res) => {
    const index=users.findIndex((user)=>user.id==Number(req.params.id)); //finds the index of the id(given in the req) in the users array
    users.splice(index,1); //delete exactly 1 element starting from index = index
    fs.writeFile("MOCK_DATA.json",JSON.stringify(users),(err,data)=>{
        return res.send(`deleted the user with the userid ${req.params.id}`)
    })

  });

  app.post("/api/users",(req,res)=>{
    const user=req.body; //the content we passed using post request is caught inside the req.body
    users.push({ id:users.length+1, ...user}) //pushes the new user with the userid
    fs.writeFile("./MOCK_DATA.json", JSON.stringify(users), (err)=>{ //writing the data back to the MOCK_DATA.json, we need to comvert the  users to string before writing it to MOCK_DATA.json
        //writeFile replaces and writes the users whole from the starting that is it writes all 1000 users(in our case) everytime we use writefile
        return res.send(`User entered with userID ${users.length}`);
    })

  })

app.listen(PORT, () => console.log(`Server started at port: ${PORT}`));
