const User = require("../Models/user");
const { Router } = require("express");

const router = Router();

router.get("/signin", (req, res) => {
  res.render("signin");
});

router.post("/signin",async (req, res) => {
  const { email, password } = req.body;
try {
  
  const token =await User.matchPasswordAndGenerateToken(email, password); //here we got the generated token after passwords matched and user loged in

  res.cookie("Token",token).redirect("/") //now when user log in, we will create the cookie for him here only, cookie name is "Token" AND It will be containing the token we generated above and we will redirect the user to the homepagee(for now)
  
} catch (error) {
  return res.render("signin", {error: "Incorrect Email or password"}) //if password dont match then render signin page and send error object(on whose basis we will show alert, refer to nav.ejs)
  
}
});

router.get("/signup", (req, res) => {
  res.render("signup");
});

router.post("/signup", async (req, res) => {
  const { fullName, email, password } = req.body;
  await User.create({
    fullName,
    email,
    password,
  });
  return res.redirect("/user/signin");

});



router.get("/logout", (req,res)=>{
  res.clearCookie("Token").redirect("/")  //delete the cookie named Token and goes to home page and if we delete the cookie we will be logged out automatically
})

module.exports = router;
