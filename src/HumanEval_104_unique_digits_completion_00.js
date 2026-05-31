//Given an array of positive integers x. return a sorted array of all 
// elements that hasn't any even digit.
// Note: Returned array should be sorted in increasing order.
// For example:
// >>> unique_digits([15, 33, 1422, 1])
// [1, 15, 33]
// >>> unique_digits([152, 323, 1422, 10])
// []
function unique_digits(x){

    let result = [];
    for(let i=0;i<x.length;i++){
        if(isEvenDigit(x[i])){
            continue;
        }
        result.push(x[i]);
    }
    return result.sort((a,b)=>a-b);
}
