const http = require("http");
const fs = require("fs");
const url = require("url") //downloaded this external package using npm i url

const myserver = http.createServer((req, res) => {
    if(req.url==="/favicon.ico") return res.end(); //this prevents this default favicon url request to be entered in the logs
    const log = `${Date.now()}: ${req.url} new Request Recived\n`;
    const myurl=url.parse(req.url, true) //divides the req.url in different things and store the result in myurl variable
    //true means parse or divides the query parameters also
    console.log(req.url)
    console.log(myurl) //it gives all the details and parts of the url only
    fs.appendFile("log.txt", log, (err, data) => {
        switch (myurl.pathname) { //now this myurl.pathnmame takes out the pathname only and ignores other things like query parameter,etc
        //if we have used req.url only in switchcase then the switchcase wont work properly when there are other things in the url as well like query parameters,etc
            case "/":
                res.end("this is homepage");
                break;
            case "/about":
                const username=myurl.query.myname; //whatever the value of myname in the query parameters assign that to username
                res.end(`hi ${username}`);
                break;
            case "/search":
                const search = myurl.query.search_query;
                res.end(`Here are your results for ${search}`);
                //use this url to understand above case localhost:8001/search?search_query=tic+tac+toe+game
            default:
                res.end("Error 404, page not found");
        }
    });
});

myserver.listen(8001, () => {
    console.log("Server started");
});
