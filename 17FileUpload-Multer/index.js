const path = require("path");
const express = require("express");
const multer = require("multer")


const app = express();
const PORT = 8000;

app.set("view engine", "ejs");
app.set("views", path.resolve("./views"));

const storage = multer.diskStorage({ //diskstoragae func helps us to manage the storage of the image
  destination: function(req, file, cb) { //cb here is callback which returns error and folder where the file needs to be stored
    return cb(null, "./uploads"); //in this uploads folder we will be able to see the uploaded file correctly(coz we have used multer.diskStorage thats why we are able to see the file)
  },
  filename: function(req, file, cb) { //cb here is callback func which returns the error and the filename which we want to give to the uploaded file
    return cb(null, `${Date.now()}-${file.originalname}`);
  },
});

const upload = multer({ storage: storage }); //upload is instance of multer to which we passed our storage in its storage(like where to store,etc)


app.use(express.json());
app.use(express.urlencoded({extended:false})) //middleware use to parse the form data coming from the end

app.get("/", (req, res) => {
    return res.render("homepage");
});

app.post("/upload",upload.single("profileImage") //telling it to upload and take only single file named profileImage which same we sent through our form on frontend
, (req,res)=>{
    console.log(req.body);
    console.log(req.file)

    return res.redirect("/");

})

app.listen(PORT, () => console.log(`Server Started at PORT:8000`));
