//Circular shift the digits of the integer x, shift the digits right by shift
// and return the result as a string.
// If shift > number of digits, return digits reversed.
// >>> circular_shift(12, 1)
// "21"
// >>> circular_shift(12, 2)
// "12"
function circular_shift(x, shift){

    let str = x.toString();
    if(shift >= str.length){
        return str.split('').reverse().join('');
    }
    let left = str.substring(str.length - shift);
    let right = str.substring(0, str.length - shift);
    return left + right;
}