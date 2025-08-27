const express = require("express");
const URL = require("../Models/url");
const { restrictTo } = require("../Middleware/auth");

const router = express.Router();

router.get("/admin", restrictTo(["ADMIN"]), async(req,res)=>{
  const allURLs = await URL.find({});
  return res.render("home", {
    urls: allURLs,
  });

})

router.get("/",restrictTo(["NORMAL", "ADMIN"]), async (req, res) => {
  const allURLs = await URL.find({createdBy:req.user._id});
  return res.render("home", {
    urls: allURLs,
  });
});

router.get("/signup", (req, res) => {
  res.render("signup");
});

router.get("/login",(req,res)=>{
    res.render("login")
})

module.exports = router;
