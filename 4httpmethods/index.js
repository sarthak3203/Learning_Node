const http = require("http");
const fs = require("fs");
const url = require("url");

function handler(req, res) {
    if(req.url === "/favicon.ico") return res.end();
    const log = `${Date.now()}: ${req.method} ${req.url} new Request Recived\n`; //req.method tells us the type of request made like get or post or patch or delete or etc
    const myurl = url.parse(req.url, true);

    fs.appendFile("log.txt", log, (err, data) => {
        switch (myurl.pathname) {
            case "/":
                res.end("this is homepage");
                break;
            case "/about":
                const username = myurl.query.myname;
                res.end(`hi ${username}`);
                break;
            case "/search":
                const search = myurl.query.search_query;
                res.end(`Here are your results for ${search}`);
                break;
            case "/signup":
                if(req.method==="GET") res.end("this is a signup form");
                else if(req.method==="POST"){
                    //db queries to send and add data to the db and perform required operations
                    res.end("success");
                }
                break;
            default:
                res.end("Error 404, page not found");
        }
    });
}

const myserver = http.createServer(handler);

myserver.listen(8002, () => {
    console.log("Server started");
});



//now this code can be too lenghty and can become unmanageable if write all 5 http methods to all paths using if else

//to avoid this and make this code maintainble, we use express.js
