const file = require("fs"); //calling builtin node package

//file.writeFileSync("./test.txt","hey there how are you"); 
// synchronous way to create file

//file.writeFile("./test.txt","This is asynchronous way",(err)=>{}); 
//we need to pass a error function as well with asynchronous in case it throws error


//const result = file.readFileSync("./readit.txt","utf-8"); //we need to give the file which we want to read and the encoding
//console.log(result);


// file.readFile("areadit.txt","utf-8",(err,result)=>{
//     if(err){console.log("there is an error")}
//     else {console.log(result)};
// })
//in asynchronous we need to pass the callback function which will throw error if any otherwise print the result

//to append file
file.appendFileSync("readit.txt","this content will be added to the readit file");