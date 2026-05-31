//prime_fib returns n-th number that is a Fibonacci number and it's also prime.
// >>> prime_fib(1)
// 2
// >>> prime_fib(2)
// 3
// >>> prime_fib(3)
// 5
// >>> prime_fib(4)
// 13
// >>> prime_fib(5)
// 89
function prime_fib(n){

    let fib = [0, 1];
    while(true){
        let nextFib = fib[fib.length - 1] + fib[fib.length - 2];
        if(nextFib > 1e6) break;
        fib.push(nextFib);
    }
    for(let i = 0; i < fib.length; i++){
        if(fib[i] % 2 !== 0 && isPrime(fib[i])){
            n--;
            if(n === 0) return fib[i];
        }
    }
}
