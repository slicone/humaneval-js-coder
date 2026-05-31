//You are given a 2 dimensional data, as a nested arrays,
// which is similar to matrix, however, unlike matrices,
// each row may contain a different number of columns.
// Given lst, and integer x, find integers x in the array,
// and return array of arrays, [(x1, y1), (x2, y2) ...] such that
// each array is a coordinate - (row, columns), starting with 0.
// Sort coordinates initially by rows in ascending order.
// Also, sort coordinates of the row by columns in descending order.
// Examples:
// >>> get_row([[1, 2, 3, 4, 5, 6], [1, 2, 3, 4, 1, 6], [1, 2, 3, 4, 5, 1]], 1)
// [[0, 0], [1, 4], [1, 0], [2, 5], [2, 0]]
// >>> get_row([], 1)
// []
// >>> get_row([[], [1], [1, 2, 3]], 3)
// [[2, 2]]
function get_row(lst, x){

    let result = [];
    for(let i=0;i<lst.length;i++){
        if(lst[i].includes(x)){
            result.push([i,lst[i].indexOf(x)]);
        }
    }
    result.sort((a,b)=>{
        if(a[0]<b[0]){
            return -1;
        }else if(a[0]>b[0]){
            return 1;
        }else{
            if(a[1]>b[1]){
                return -1;
            }else if(a[1]<b[1]){
                return 1;
            }else{
                return 0;
            }
        }
    });
    return result;
}
