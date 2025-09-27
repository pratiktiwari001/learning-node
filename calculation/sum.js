// export function calculateSum(a,b){
function calculateSum(a,b){
    console.log(a+b);
}

// export let x = 23;
let x = 23;

// we cannot access the variables and functions outside its module unless the module allows
// this is exporting or allowing calculateSum to be accessed outside this module
module.exports = {calculateSum,x};
