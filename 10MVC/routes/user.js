const express = require("express");
const {
  handleAllUsers,
  handleGetUserById,
  handleUpdateUserById,
  handleDeleteUserById,
  handleCreateUser,
} = require("../controllers/user");

const router = express.Router(); //when we make a seperate file of route, we use this router instead of that instance of express(app)that we used before

//in this code, every req is going to /users only, so we can remove it and handle this in out index.js file

//these .get, .post , .patch etc are called controllers, they also should be in diff file inside the function and we will directly pass those functions here

router.route("/").get(handleAllUsers).post(handleCreateUser); //in this way we will create the functions in controllers folder inside the.js file and pass those functions here in this methods

router
  .route("/:id")
  .get(handleGetUserById)
  .patch(handleUpdateUserById)
  .delete(handleDeleteUserById);

module.exports = router;
