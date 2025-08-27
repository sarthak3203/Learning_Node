const fs=require("fs");

console.log("123");

//this is a blocking req which do not let any operations perform until this request is fulfilled
const result=fs.readFileSync("contacts.txt","utf-8");
console.log(result);

//this console log will only be printed when the above blocking request is fulfilled
console.log("456");