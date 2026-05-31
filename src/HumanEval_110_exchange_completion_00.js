//In this problem, you will implement a function that takes two arrays of numbers,
// and determines whether it is possible to perform an exchange of elements
// between them to make lst1 an array of only even numbers.
// There is no limit on the number of exchanged elements between lst1 and lst2.
// If it is possible to exchange elements between the lst1 and lst2 to make
// all the elements of lst1 to be even, return "YES".
// Otherwise, return "NO".
// For example:
// >>> exchange([1, 2, 3, 4], [1, 2, 3, 4])
// "YES"
// >>> exchange([1, 2, 3, 4], [1, 5, 3, 4])
// "NO"
// It is assumed that the input arrays will be non-empty.
function exchange(lst1, lst2){
 
    let count = 0;
    for(let i=0; i<lst1.length; i++){
        if(lst1[i]%2 !== 0){
            count++;
        }
    }
    for(let j=0; j<lst2.length; j++){
        if(lst2[j]%2 !== 0){
            count--;
        }
    }
    if(count === 0){
        return "YES";
    }else{
        return "NO";
    }
}
