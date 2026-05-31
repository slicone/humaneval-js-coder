//Write a function count_nums which takes an array of integers and returns
// the number of elements which has a sum of digits > 0.
// If a number is negative, then its first signed digit will be negative:
// e.g. -123 has signed digits -1, 2, and 3.
// >>> count_nums([])
// 0
// >>> count_nums([-1, 11, -11])
// 1
// >>> count_nums([1, 1, 2])
// 3
function count_nums(arr){

    let count = 0;
    for(let i=0;i<arr.length;i++){
        if(arr[i]>0){
            let num = arr[i];
            while(num>0){
                let digit = num%10;
                if(digit>0){
                    count++;
                }
                num = Math.floor(num/10);
            }
        }else{
            let num = Math.abs(arr[i]);
            while(num>0){
                let digit = num%10;
                if(digit>0){
                    count++;
                }
                num = Math.floor(num/10);
            }
        }
    }
    return count;
}