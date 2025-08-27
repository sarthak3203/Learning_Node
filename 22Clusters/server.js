const cluster = require("node:cluster");
const os = require("os");
const express = require("express");

const totalCPUs = os.cpus().length; //tells the number of cores in our laptop/device


if (cluster.isPrimary) {
  //if the server is main and primary, create its workers/threads equal to the total cores in out system
  for (let i = 0; i < totalCPUs; i++) {
    cluster.fork(); //create the worker server or threads(which acts as a server)
  }
} else { //else it is the worker server therefore run our whole server on it
  const app = express();
  const PORT = 8000;

  app.get("/", (req, res) => {
    res.json({
      message: `hello from express server ${process.pid}`,
    });
  });

  app.listen(PORT, () => {
    console.log("server started at PORT: ", PORT);  //it will show 8 times Server started at PORT: 8000 coz we have 8 core cpu so 8 servers will be created
  });
}
