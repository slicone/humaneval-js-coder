//Write a function that accepts two arrays of strings and returns the array that has 
// total number of chars in the all strings of the array less than the other array.
// if the two arrays have the same number of chars, return the first array.
// Examples
// >>> total_match([], [])
// []
// >>> total_match(["hi", "admin"], ["hI", "Hi"])
// ["hI", "Hi"]
// >>> total_match(["hi", "admin"], ["hi", "hi", "admin", "project"])
// ["hi", "admin"]
// >>> total_match(["hi", "admin"], ["hI", "hi", "hi"])
// ["hI", "hi", "hi"]
// >>> total_match(["4"], ["1", "2", "3", "4", "5"])
// ["4"]
function total_match(lst1, lst2){

    let count1 = 0;
    let count2 = 0;
    for(let i=0; i<lst1.length; i++){
        count1 += lst1[i].length;
    }
    for(let i=0; i<lst2.length; i++){
        count2 += lst2[i].length;
    }
    if(count1 < count2){
        return lst1;
    }else if(count1 > count2){
        return lst2;
    }else{
        return lst1;
    }
}