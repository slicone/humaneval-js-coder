//This function takes an array l and returns an array l' such that
// l' is identical to l in the odd indicies, while its values at the even indicies are equal
// to the values of the even indicies of l, but sorted.
// >>> sort_even([1, 2, 3])
// [1, 2, 3]
// >>> sort_even([5, 6, 3, 4])
// [3, 6, 5, 4]
function sort_even(l){

    let even = [];
    for(let i=0; i<l.length; i++){
        if(i%2==0){
            even.push(l[i]);
        }
    }
    even.sort((a,b)=>a-b);
    let result = [];
    let j=0;
    for(let i=0; i<l.length; i++){
        if(i%2==0){
            result.push(even[j++]);
        }else{
            result.push(l[i]);
        }
    }
    return result;
}
