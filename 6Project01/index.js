const express = require("express");
const users = require("./MOCK_DATA.json"); //require or import the mock data in user variable

const app = express();
const PORT = 8005;

//routes
app.get("/api/users", (req, res) => {
  return res.json(users); //its a good practice to use return keyword
});

app
  .route("/api/users/:id") //if route is same for more than 1 method, then we can merge all the method on the same route like this
  //params is use to store dynamic path varible, like id in this case
  .get((req, res) => {
    //:id means its a variable that is dynamic and  can be anything
    const id = Number(req.params.id); //find and take out and converts the string id to number
    const user = users.find((user) => user.id === id); //find the user with that id
    res.json(user);
  })
  .patch((req, res) => {
    //edit user with this id
    return res.json({ status: "pending" });
  })
  .delete((req, res) => {
    //delete user with this id
    return res.json({ status: "pending" });
  });

app.listen(PORT, () => console.log(`Server started at port: ${PORT}`));

{
  /*

  this is used to send html file to the serve, in this way we do server side rendering

  app.get("/users", (req, res) => {
  const html = `
    <ul>
      ${users.map((user) => `<li>${user.first_name}</li>`).join("")} //join these LI using nothing
    </ul>
  `;
  res.send(html);
});
 */
}
