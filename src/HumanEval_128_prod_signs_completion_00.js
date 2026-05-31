//You are given an array arr of integers and you need to return
// sum of magnitudes of integers multiplied by product of all signs
// of each number in the array, represented by 1, -1 or 0.
// Note: return undefined for empty arr.
// Example:
// >>> prod_signs([1, 2, 2, -4])
// 9
// >>> prod_signs([0, 1])
// 0
// >>> prod_signs([])
// undefined
function prod_signs(arr){

    if(!arr.length) return undefined;
    let sign = 1;
    let sum = 0;
    for(let i=0;i<arr.length;i++){
        if(arr[i] === 0){
            return 0;
        }
        sign *= Math.sign(arr[i]);
        sum += Math.abs(arr[i]);
    }
    return sum * sign;
}