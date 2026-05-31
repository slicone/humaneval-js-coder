//Create a function that takes integers, floats, or strings representing
// real numbers, and returns the larger variable in its given variable type.
// Return undefined if the values are equal.
// Note: If a real number is represented as a string, the floating point might be . or ,
// >>> compare_one(1, 2.5)
// 2.5
// >>> compare_one(1, "2,3")
// "2,3"
// >>> compare_one("5,1", "6")
// "6"
// >>> compare_one("1", 1)
// undefined
function compare_one(a, b){

    let numA = parseFloat(a);
    let numB = parseFloat(b);

    if(numA === numB){
        return undefined;
    }else if(typeof a === 'string' && typeof b === 'string'){
        if(a.includes(',')){
            a = a.replace(',', '.');
        }
        if(b.includes(',')){
            b = b.replace(',', '.');
        }

        numA = parseFloat(a);
        numB = parseFloat(b);

        if(numA > numB){
            return a;
        } else {
            return b;
        }
    }else{
        if(numA > numB){
            return a;
        } else {
            return b;
        }
    }
}
