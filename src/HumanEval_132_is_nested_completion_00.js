//Create a function that takes a string as input which contains only square brackets.
// The function should return true if and only if there is a valid subsequence of brackets 
// where at least one bracket in the subsequence is nested.
// >>> is_nested("[[]]")
// true
// >>> is_nested("[]]]]]]][[[[[]")
// false
// >>> is_nested("[][]")
// false
// >>> is_nested("[]")
// false
// >>> is_nested("[[][]]")
// true
// >>> is_nested("[[]][[")
// true
function is_nested(string){

    let stack = [];
    for(let i=0;i<string.length;i++){
        if(string[i]=='['){
            stack.push(string[i]);
        }else{
            if(stack.length>1 && stack.pop()=='['){
                return true;
            }
        }
    }
    return false;
}