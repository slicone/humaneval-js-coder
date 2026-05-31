//Check if two words have the same characters.
// >>> same_chars("eabcdzzzz", "dddzzzzzzzddeddabc")
// true
// >>> same_chars("abcd", "dddddddabc")
// true
// >>> same_chars("dddddddabc", "abcd")
// true
// >>> same_chars("eabcd", "dddddddabc")
// false
// >>> same_chars("abcd", "dddddddabce")
// false
// >>> same_chars("eabcdzzzz", "dddzzzzzzzddddabc")
// false
function same_chars(s0, s1){

    let arr = [];
    for(let i=0;i<s0.length;i++){
        if(arr.includes(s0[i])){
            return false;
        }
        else{
            arr.push(s0[i]);
        }
    }
    for(let i=0;i<s1.length;i++){
        if(arr.includes(s1[i])){
            return true;
        }
        else{
            return false;
        }
    }
}