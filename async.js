const https = require("https");
const fs = require("fs");

let a = 234;
let b = 4831;

console.log("Hello World!");

https.get("https://jsonplaceholder.typicode.com/todos/1",(res)=>{
    console.log("Data fetched using API");
});

fs.readFile("dummy.txt","utf8",(err,data)=>{
    console.log(data);
});

setTimeout(()=>{
    console.log("Execution after 3 seconds")
},3000);

function multiply(a,b){
    return a*b;
}
let result = multiply(a,b);
console.log(result);
