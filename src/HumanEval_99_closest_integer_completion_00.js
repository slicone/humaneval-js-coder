//Create a function that takes a value (string) representing a number
// and returns the closest integer to it. If the number is equidistant
// from two integers, round it away from zero.
// Examples
// >>> closest_integer("10")
// 10
// >>> closest_integer("15.3")
// 15
// Note:
// Rounding away from zero means that if the given number is equidistant
// from two integers, the one you should return is the one that is the
// farthest from zero. For example closest_integer("14.5") should
// return 15 and closest_integer("-14.5") should return -15.
function closest_integer(value){

    let num = parseFloat(value);
    let roundedNum;
    
    // Check if the number is positive or negative
    if(num > 0){
        // Round up if the decimal part is greater than or equal to 0.5
        roundedNum = Math.ceil(num);
    } else {
        // Round down if the decimal part is less than 0.5
        roundedNum = Math.floor(num);
    }
    
    return roundedNum;
}
