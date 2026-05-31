//Insert a number 'delimeter' between every two consecutive elements of input array `numbers'
// >>> intersperse([], 4)
// []
// >>> intersperse([1, 2, 3], 4)
// [1, 4, 2, 4, 3]
function intersperse(numbers, delimeter){

    return numbers.map((num, index) => {
        if(index === numbers.length - 1){
            return num;
        } else{
            return num + delimeter;
        }
    });
}
