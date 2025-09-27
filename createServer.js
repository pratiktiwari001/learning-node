const http = require("http");

const server = http.createServer((req, res)=> {
    if (req.url === "/secretData") {
        res.end("There is no Secret Data Available!!");
    } else {
        res.end("Hello World!!");
    }
});

server.listen(3300, () => {
    console.log("Server is running on http://localhost:3300");
});
