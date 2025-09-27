
// here we are accessing functions of sum and mult modules and then exporting it
const {calculateMultiply} = require("./mult");
const {calculateSum,x} = require("./sum")

module.exports = {calculateMultiply,calculateSum,x};