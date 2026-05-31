//Given array of numbers (of at least two elements), apply a linear transform to that array,
// such that the smallest number will become 0 and the largest will become 1
// >>> rescale_to_unit([1.0, 2.0, 3.0, 4.0, 5.0])
// [0.0, 0.25, 0.5, 0.75, 1.0]
function rescale_to_unit(numbers){

    let min = Math.min(...numbers);
    let max = Math.max(...numbers);
    let range = max - min;
    return numbers.map(num => (num - min) / range);
}
