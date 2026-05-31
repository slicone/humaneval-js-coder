//Given two positive integers a and b, return the even digits between a
// and b, in ascending order.
// For example:
// >>> generate_integers(2, 8)
// [2, 4, 6, 8]
// >>> generate_integers(8, 2)
// [2, 4, 6, 8]
// >>> generate_integers(10, 14)
// []
function generate_integers(a, b){

    let result = [];
    for(let i=a; i<=b; i++){
        if(i.toString().includes('0') && i.toString().includes('2') && i.toString().includes('4') && i.toString().includes('6') && i.toString().includes('8')){
            result.push(i);
        }
    }
    return result.sort((a,b) => a-b);
}
