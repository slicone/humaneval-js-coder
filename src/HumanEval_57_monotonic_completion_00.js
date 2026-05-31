//Return true is array elements are monotonically increasing or decreasing.
// >>> monotonic([1, 2, 4, 20])
// true
// >>> monotonic([1, 20, 4, 10])
// false
// >>> monotonic([4, 1, 0, -10])
// true
function monotonic(l){

    let direction = l[1] - l[0];
    for(let i=1; i<l.length-1; i++){
        if((l[i+1]-l[i]) * direction < 0){
            return false;
        }
    }
    return true;
}
