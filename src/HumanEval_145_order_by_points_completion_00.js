//Write a function which sorts the given array of integers
// in ascending order according to the sum of their digits.
// Note: if there are several items with similar sum of their digits,
// order them based on their index in original array.
// For example:
// >>> order_by_points([1, 11, -1, -11, -12])
// [-1, -11, 1, -12, 11]
// >>> order_by_points([])
// []
function order_by_points(nums){

    return nums.sort((a,b)=>{
        let sumA = a.toString().split('').reduce((acc,c)=>acc+c*1,0);
        let sumB = b.toString().split('').reduce((acc,c)=>acc+c*1,0);
        if(sumA === sumB){
            return nums.indexOf(a) - nums.indexOf(b);
        }
        return sumA - sumB;
    });
}