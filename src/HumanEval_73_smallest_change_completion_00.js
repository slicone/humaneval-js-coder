//Given an array arr of integers, find the minimum number of elements that
// need to be changed to make the array palindromic. A palindromic array is an array that
// is read the same backwards and forwards. In one change, you can change one element to any other element.
// For example:
// >>> smallest_change([1, 2, 3, 5, 4, 7, 9, 6])
// 4
// >>> smallest_change([1, 2, 3, 4, 3, 2, 2])
// 1
// >>> smallest_change([1, 2, 3, 2, 1])
// 0
function smallest_change(arr){

    let left = 0;
    let right = arr.length - 1;
    let changes = 0;

    while(left < right){
        if(arr[left] !== arr[right]){
            changes++;
        }
        left++;
        right--;
    }

    return changes;
}
