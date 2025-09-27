const crypto = require("crypto");

console.log("Hello World!");

var a = 328;
var b = 97832;

//pbkdf2 - Password Based Key Derivative Function

//Sync Function - WILL BLOCK THE MAIN THREAD - Don't use it
//Sync Functions will not have a callback with it
crypto.pbkdf2Sync("password","salt",5000000,30,"sha512");
console.log("Key is generated Synchronously");

//Even the timeout duration is 0 ms still it wil be offloaded to libUV - libuv will return callback to callstack after call stack becomes empty
//setTimeout will run immediately once the call stack of main thread becomes empty or after GEC is done
setTimeout(()=>{
    console.log("Run me Immediately!!!")
},0);


//Async Function - By Default
crypto.pbkdf2("password","salt",5000000,30,"sha512",(err,key)=>{
    console.log("Key is generated Asynchronously");
});


function multiply(a,b){
    return a*b;
}

let res = multiply(a,b);
console.log(res);