//Create a function that returns an array (a, b), where 'a' is
// the largest of negative integers, and 'b' is the smallest
// of positive integers in an array.
// If there is no negative or positive integers, return them as undefined.
// Examples:
// >>> largest_smallest_integers([2, 4, 1, 3, 5, 7])
// [undefined, 1]
// >>> largest_smallest_integers([])
// [undefined, undefined]
// >>> largest_smallest_integers([0])
// [undefined, undefined]
function largest_smallest_integers(lst){

    let neg = lst.filter(n => n < 0).sort((a,b) => a-b);
    let pos = lst.filter(n => n > 0).sort((a,b) => a-b);

    if(neg.length === 0){
        neg = undefined;
    }
    if(pos.length === 0){
        pos = undefined;
    }

    return [neg,pos];
}
