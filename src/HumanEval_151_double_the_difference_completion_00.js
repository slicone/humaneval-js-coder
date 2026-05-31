//Given an array of numbers, return the sum of squares of the numbers
// in the array that are odd. Ignore numbers that are negative or not integers.
// >>> double_the_difference([1, 3, 2, 0])
// 10
// >>> double_the_difference([-1, -2, 0])
// 0
// >>> double_the_difference([9, -2])
// 81
// >>> double_the_difference([0])
// 0
// If the input array is empty, return 0.
function double_the_difference(lst){

    let sum = 0;
    for(let i=0;i<lst.length;i++){
        if(typeof lst[i] === 'number' && lst[i]%2 !== 0){
            sum += lst[i]*lst[i];
        }
    }
    return sum*2;
}
