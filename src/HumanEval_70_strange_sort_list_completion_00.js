//Given array of integers, return array in strange order.
// Strange sorting, is when you start with the minimum value,
// then maximum of the remaining integers, then minimum and so on.
// Examples:
// >>> strange_sort_list([1, 2, 3, 4])
// [1, 4, 2, 3]
// >>> strange_sort_list([5, 5, 5, 5])
// [5, 5, 5, 5]
// >>> strange_sort_list([])
// []
function strange_sort_list(lst){

    let sorted = lst.sort((a,b) => a-b);
    let result = [];
    while(sorted.length > 0){
        if(sorted.length % 2 === 0){
            result.push(sorted.shift());
            result.push(sorted.pop());
        }else{
            result.push(sorted.shift());
        }
    }
    return result;
}