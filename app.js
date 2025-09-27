require("./abc.js");
// const{x,calculateSum} = require("./calculation/sum.js")
// const{calculateMultiply} = require("./calculation/mult.js")

// import { calculateSum,x} from "./sum.js";


// here we have imported mult and sum modules into index.js file and accessed it using folder name
const {x,calculateMultiply,calculateSum} = require("./calculation")
const data = require("./data.json");

console.log("Hello World!!")
console.log(JSON.stringify(data));
console.log(__dirname);

var a = 20;
var b = 40;
console.log(x);
calculateSum(a,b);
calculateMultiply(a,b);