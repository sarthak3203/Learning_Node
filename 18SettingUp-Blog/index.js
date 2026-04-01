const express = require("express");
const path = require("path");
const userRoute = require("./routes/user");
const mongoose = require("mongoose");
const cookieParser = require("cookie-parser");
const { checkForAuthenticationCookie } = require("./middleware/authentication");
const blogRoute = require("./routes/blog");
const Blog = require("./Models/blog");

const PORT = 8000;
const app = express();

mongoose
  .connect("mongodb://localhost:27017/blogify") //this blogify is the name of the db
  .then((e) => console.log("mongo db connected"));

app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(checkForAuthenticationCookie("Token")); //passsing the name of our cookie
app.use(express.static(path.resolve("./Public"))); //this middleware is necessary to access the user uploaded image inside the card coz express by default cannot access any static files like css js images etc until we tell it to use some folder as static folder

app.set("view engine", "ejs");
app.set("views", path.resolve("./Views"));

app.get("/", async (req, res) => {
  const allBlogs = await Blog.find({}); //.sort("createdAt", -1); //sorting the blogs on the basis of createdAt and -1 means sort in descending order that is latest first
  res.render("home", { user: req.user, blogs: allBlogs });
  //we get req.user from checkForAuthenticationCookie middleware
});

app.use("/user", userRoute);
app.use("/blog", blogRoute);

app.listen(PORT, () => {
  console.log("Port started on", PORT);
});
