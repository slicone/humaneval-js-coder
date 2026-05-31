//Complete the function that takes two integers and returns 
// the product of their unit digits.
// Assume the input is always valid.
// Examples:
// >>> multiply(148, 412)
// 16
// >>> multiply(19, 28)
// 72
// >>> multiply(2020, 1851)
// 0
// >>> multiply(14, -15)
// 20
function multiply(a, b){

    let aUnit = Math.abs(a) % 10;
    let bUnit = Math.abs(b) % 10;
    return aUnit * bUnit;
}