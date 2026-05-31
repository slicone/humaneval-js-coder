//Given a positive integer n, return the count of the numbers of n-digit
// positive integers that start or end with 1.
function starts_one_ends(n){

    if(n===1){
        return 1;
    }
    else{
        return (9*Math.pow(10,n-2));
    }
}