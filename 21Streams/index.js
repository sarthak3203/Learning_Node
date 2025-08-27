const express = require("express");
const fs = require("fs");
const zlib = require("zlib");

const app = express();

fs.createReadStream("./sample.txt").pipe(
  zlib.createGzip().pipe(fs.createWriteStream("./sample.zip"))
);
//The code reads the file "sample.txt," compresses it with gzip, and saves it as "sample.zip" using streams. The pipe method connects the readable stream (file read) to a writable stream (file write) through a transform stream (gzip), allowing data to flow automatically and efficiently from one to the next without storing all data in memory. In simple terms, pipe acts like a conveyor belt passing data smoothly between steps.

app.get("/", (req, res) => {
  const stream = fs.createReadStream("./sample.txt", "utf-8"); //creating a readstream by giving filename on which we want to create the stream and its encoding(text or what)
  stream.on("data", (chunk) => {
    res.write(chunk);
  }); // this means whenever data comes to us, take the chunk and send it to the user. chunk is the very smaller part of the data
  stream.on("end", () => {
    res.end();
  }); //when the data is finished or ended, end the req response cycle with the user
});

app.listen(9000, () => {
  console.log("connected to port 9000");
});
