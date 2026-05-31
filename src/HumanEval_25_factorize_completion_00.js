//Return array of prime factors of given integer in the order from smallest to largest.
// Each of the factors should be arrayed number of times corresponding to how many times it appeares in factorization.
// Input number should be equal to the product of all factors
// >>> factorize(8)
// [2, 2, 2]
// >>> factorize(25)
// [5, 5]
// >>> factorize(70)
// [2, 5, 7]
function factorize(n){

    let arr = [];
    for(let i=2; i<=n; i++){
        while(n%i===0){
            arr.push(i);
            n/=i;
        }
    }
    return arr;
}
