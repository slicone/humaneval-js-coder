//Change numerical base of input number x to base.
// return string representation after the conversion.
// base numbers are less than 10.
// >>> change_base(8, 3)
// "22"
// >>> change_base(8, 2)
// "1000"
// >>> change_base(7, 2)
// "111"
function change_base(x, base){

    let result = '';
    while (x > 0) {
        result = (x % base).toString() + result;
        x = Math.floor(x / base);
    }
    return result;
}
