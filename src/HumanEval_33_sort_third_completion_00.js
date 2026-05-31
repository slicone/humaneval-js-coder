//This function takes an array l and returns an array l' such that
// l' is identical to l in the indicies that are not divisible by three, while its values at the indicies that are divisible by three are equal
// to the values of the corresponding indicies of l, but sorted.
// >>> sort_third([1, 2, 3])
// [1, 2, 3]
// >>> sort_third([5, 6, 3, 4, 8, 9, 2])
// [2, 6, 3, 4, 8, 9, 5]
function sort_third(l){

    var l_prime = [];
    for(var i=0; i<l.length; i++){
        if(i%3 != 0){
            l_prime.push(l[i]);
        }
        else{
            l_prime.push(l[i].sort());
        }
    }
    return l_prime;
}
