//For a given array of integers, return an array consisting of a sum and a product of all the integers in an array.
// Empty sum should be equal to 0 and empty product should be equal to 1.
// >>> sum_product([])
// [0, 1]
// >>> sum_product([1, 2, 3, 4])
// [10, 24]
function sum_product(numbers){

    let sum = numbers.reduce((acc, num) => acc + num, 0);
    let product = numbers.reduce((acc, num) => acc * num, 1);
    return [sum, product];
}
