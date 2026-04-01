const http = require("http"); //http is builtin module in node
const fs = require("fs");//creating a log file which contains detail about every req made

const myserver= http.createServer((req,res)=>{ //createserver used to create server

    const log=`${Date.now()}: ${req.url} Request Recived\n`

    fs.appendFile("log.txt", log, (err,data)=>{ //enter the log for each req in log.txt
        switch(req.url){
            case "/": res.end("this is homepage");
            break;
            case "/about": res.end("Im sarthak and this is my server");
            break;
            default: res.end("Error 404, page not found");
            //like this switch case, we can give different responses to the different urls entered by the user
        }
    })
    console.log("new req received");
    //console.log(req); //print the req object which contains very detailed and long info about the user who made the req
    //res.end("hello from server") //res.end means sending the response and ending the request
})

//createserver has a request handler function which gives two objects req and res, req contains every metadata about the req, like who made req, from where and what,etc
//res is  used to send the response back to the user who made the req

//now we need to start our server on a port, where user will send the req and server will listen them
myserver.listen(8000,()=>{console.log("Server started")})
//8000 is the port number and the callback func is for me to know that the server has been started successfully


//now go to our server that is "localhost:8000" it will show hello from server and in console/terminal new req recieved will be printed