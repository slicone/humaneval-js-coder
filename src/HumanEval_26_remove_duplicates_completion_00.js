//From an array of integers, remove all elements that occur more than once.
// Keep order of elements left the same as in the input.
// >>> remove_duplicates([1, 2, 3, 2, 4])
// [1, 3, 4]
function remove_duplicates(numbers){

    let seen = new Set();
    let result = [];

    for(let num of numbers){
        if(!seen.has(num)){
            seen.add(num);
            result.push(num);
        }
    }

    return result;
}
