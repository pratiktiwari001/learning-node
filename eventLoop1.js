const fs = require("fs");

setImmediate(() => { console.log("Immediate Outer!!") });

setTimeout(() => { console.log("Timer Outer!!") }, 1000);

Promise.resolve("Promise").then(console.log);

fs.readFile("./dummy.txt", "utf8", () => {
    fs.readFile("./dummy.txt", "utf8", () => {console.log("Inner File Read Done!!")});
    setTimeout(() => { console.log("Timer Inner!!") }, 0);

    process.nextTick(() => { console.log("NextTick Inner!!") })

    //The event loop by default waits at Poll phase
    //In the readfile event loop it first executes nextTick,  then moves to immediate
    setImmediate(() => { console.log("Immediate Inner!!") });

    console.log("File Read Done!!")
});

process.nextTick(() => { console.log("NextTick Outer!!") });

console.log("Last line of the file!!")

// Last line of the file!!
// NextTick Outer!!
// Promise
// Immediate Outer!!
// File Read Done!!
// NextTick Inner!!
// Immediate Inner!!
// Timer Inner!!
// Inner File Read Done!!
// Timer Outer!!
