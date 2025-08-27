const express = require("express");
const { connectDB } = require("./connection.js");
const URL = require("./Models/url.js");
const path = require("path");
const cookieParser=require("cookie-parser")
const {checkForAuthenticity,restrictTo}=require("./Middleware/auth.js")


const staticRouter = require("./Routes/staticRouter.js");
const URLrouter = require("./Routes/url");
const userRouter=require("./Routes/user.js");

const app = express();
const PORT = 8008;

connectDB("mongodb://localhost:27017/short-url").then(() =>
  console.log("Connected to MongoDB")
);

app.set("view engine", "ejs");
app.set("views", path.resolve("./views"));

app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());

app.use(checkForAuthenticity);

app.use("/url",restrictTo(["Normal"]), URLrouter);
app.use("/",staticRouter);
app.use("/user",userRouter)

app.get("/test", async (req, res) => {
  const allUrls = await URL.find({});
  res.render("home", {
    url: allUrls,
  });
});

app.get("/url/:shortID", async (req, res) => {
  const shortid = req.params.shortID;
  const entry = await URL.findOneAndUpdate(
    {
      shortID: shortid,
    },
    {
      $push: {
        visitHistory: {
          timestamp: Date.now(),
        },
      },
    }
  );
  return res.redirect(entry.redirectURL);
});

app.listen(PORT, () => {
  console.log("Server started at: ", PORT);
});
