//From a given array of integers, generate an array of rolling maximum element found until given moment
// in the sequence.
// >>> rolling_max([1, 2, 3, 2, 3, 4, 2])
// [1, 2, 3, 3, 3, 4, 4]
function rolling_max(numbers){

    let max = numbers[0];
    let result = [];
    for(let i=0; i<numbers.length; i++){
        if(max < numbers[i]){
            max = numbers[i];
        }
        result.push(max);
    }
    return result;
}
