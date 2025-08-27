const fs=require("fs");

console.log("123");

//this is a non-blocking req, which lets other operations to be fulfilled, while this request is processing, even if they are written after it
fs.readFile("contacts.txt","utf-8",(err,result)=>{
    if(err) console.log("error");
    else console.log(result);
})

//the above req does not block the other tasks while it is being processed and hence all below console log are printed before the result of the above request
console.log("456");
console.log("789");