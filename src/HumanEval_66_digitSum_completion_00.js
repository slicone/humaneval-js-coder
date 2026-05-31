//Task
// Write a function that takes a string as input and returns the sum of the upper characters only'
// ASCII codes.
// Examples:
// >>> digitSum("")
// 0
// >>> digitSum("abAB")
// 131
// >>> digitSum("abcCd")
// 67
// >>> digitSum("helloE")
// 69
// >>> digitSum("woArBld")
// 131
// >>> digitSum("aAaaaXa")
// 153
function digitSum(s){
 
    let result = 0;
    for(let i=0; i<s.length;i++){
        if(s[i].charCodeAt(0) >= 65 && s[i].charCodeAt(0) <= 90){
            result += s[i].charCodeAt(0);
        }
    }
    return result;
}