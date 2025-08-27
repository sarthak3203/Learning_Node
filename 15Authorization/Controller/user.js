const User=require("../Models/user");
const {v4:uuidv4}= require("uuid")
const {setUser} = require("../Service/auth")

async function handleUserSignUp(req,res){
    const {name, email, password} = req.body;
    await User.create({
        name,
        email,
        password
    })
    res.redirect("/")
}

async function handleUserLogin(req,res){
    const {email,password}= req.body;
    const user = await User.findOne({email,password});
    if(!user){
       return res.render("login",{
            error: "User not signed up"
        })
    }
    const token = setUser(user); //get the token from setUser in token variable
    res.cookie("uid",token ) //assign the token as the value of uid names cookie
    return res.redirect("/")
}


module.exports={
    handleUserSignUp,
    handleUserLogin
}