const { Schema, model } = require("mongoose");
const { createHmac, randomBytes } = require("crypto");
const { createTokenForTheUser } = require("../Services/authentication");

const userSchema = new Schema(
  {
    fullName: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    salt: {
      type: String,
    },
    password: {
      type: String,
      required: true,
    },
    profileImageURL: {
      type: String,
      default: "/images/user_avatar.png",
    },
    role: {
      type: String,
      enum: ["USER", "ADMIN"], //it means we can give only these two roles only, not any other word
      default: "USER",
    },
  },
  { timestamps: true }
);

//this pre function will run before saving the user, it has a function with next, which is used to pass the control to next things
userSchema.pre("save", function (next) {
  const user = this; //current user 
  if (!user.isModified("password")) return; //if password is not changes just return do nothing

  const salt = randomBytes(16).toString();
  const hashedPassword = createHmac("sha256", salt) //sha256 is the also used and salt is the thing that we have to mix
    .update(user.password) //password is the thing that we have to mix the salt to
    .digest("hex"); //return the password after mixing salt, in the hex form

  this.salt = salt;
  this.password = hashedPassword; //stored the hashed password in the db for the privacy purpose
  next();
});

//matchPassword is the function used to check whether the password given by the user and the password in the database(stored under that same user) matched or not
userSchema.static("matchPasswordAndGenerateToken", async function (email, password) {
  const user = await this.findOne({ email });
  if (!user) throw new Error("user not found");

  const salt = user.salt;
  const hashedPassword = user.password;

  const userProvidedHashed = createHmac("sha256", salt)
    .update(password)
    .digest("hex");
  //here we are creating the hash of the user given password using the user salt only, if the newly created hash matched to the user hashed password stored in the database, then we will login the user

  if (userProvidedHashed !== hashedPassword){
    throw new Error("incorrect email or password");}

  const token = createTokenForTheUser(user); //if password matches, that means we will be logging in the user, so here only generate the token for the user as the user will be logged in now
  return token; // return the generated token
});

const User = model("user", userSchema);  //this user is the name of the colletion inside the db, it will be named "users" in the db as collection

module.exports = User;
