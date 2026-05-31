//Given two arrays operator, and operand. The first array has basic algebra operations, and 
// the second array is an array of integers. Use the two given arrays to build the algebric 
// expression and return the evaluation of this expression.
// The basic algebra operations:
// Addition ( + ) 
// Subtraction ( - ) 
// Multiplication ( * ) 
// Floor division ( // ) 
// Exponentiation ( ** ) 
// Example:
// operator['+', '*', '-']
// array = [2, 3, 4, 5]
// result = 2 + 3 * 4 - 5
// => result = 9
// Note:
// The length of operator array is equal to the length of operand array minus one.
// Operand is an array of of non-negative integers.
// Operator array has at least one operator, and operand array has at least two operands.
function do_algebra(operator, operand){

    let result = operand[0];
    for(let i=1; i<operator.length; i++){
        switch(operator[i]){
            case '+':
                result += operand[i];
                break;
            case '-':
                result -= operand[i];
                break;
            case '*':
                result *= operand[i];
                break;
            case '//':
                result = Math.floor(result / operand[i]);
                break;
            case '**':
                result = Math.pow(result, operand[i]);
                break;
        }
    }
    return result;
}
