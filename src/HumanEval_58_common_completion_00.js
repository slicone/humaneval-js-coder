//Return sorted unique common elements for two arrays.
// >>> common([1, 4, 3, 34, 653, 2, 5], [5, 7, 1, 5, 9, 653, 121])
// [1, 5, 653]
// >>> common([5, 3, 2, 8], [3, 2])
// [2, 3]
function common(l1, l2){

    let result = [];
    for(let i=0; i<l1.length; i++){
        if(l2.includes(l1[i])){
            if(!result.includes(l1[i])){
                result.push(l1[i]);
            }
        }
    }
    return result;
}
