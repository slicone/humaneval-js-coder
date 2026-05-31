//Given an array of integers, sort the integers that are between 1 and 9 inclusive,
// reverse the resulting array, and then replace each digit by its corresponding name from
// "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine".
// For example:
// >>> by_length([2, 1, 1, 4, 5, 8, 2, 3])
// ["Eight", "Five", "Four", "Three", "Two", "Two", "One", "One"]
// If the array is empty, return an empty array:
// >>> by_length([])
// []
// If the array has any strange number ignore it:
// >>> by_length([1, -1, 55])
// ["One"]
function by_length(arr){

    let result = [];
    if (arr.length === 0) {
        return result;
    }
    for(let i=0; i<arr.length; i++){
        if(arr[i] >= 1 && arr[i] <= 9){
            result.push(arr[i]);
        }
    }
    result.sort((a,b)=>b-a);
    result.reverse();
    for(let i=0; i<result.length; i++){
        switch(result[i]){
            case 1: 
                result[i] = 'One';
                break;
            case 2: 
                result[i] = 'Two';
                break;
            case 3: 
                result[i] = 'Three';
                break;
            case 4: 
                result[i] = 'Four';
                break;
            case 5: 
                result[i] = 'Five';
                break;
            case 6: 
                result[i] = 'Six';
                break;
            case 7: 
                result[i] = 'Seven';
                break;
            case 8: 
                result[i] = 'Eight';
                break;
            case 9: 
                result[i] = 'Nine';
                break;
        }
    }
    return result;
}
