//You are given a string s.
// Your task is to check if the string is hapjs or not.
// A string is hapjs if its length is at least 3 and every 3 consecutive letters are distinct
// For example:
// >>> is_happy("a")
// false
// >>> is_happy("aa")
// false
// >>> is_happy("abcd")
// true
// >>> is_happy("aabb")
// false
// >>> is_happy("adb")
// true
// >>> is_happy("xyy")
// false
function is_happy(s){

    if(s.length < 3){
        return false;
    }
    for(let i = 0; i <= s.length - 3; i++){
        let subStr = s.substring(i, i + 3);
        if(subStr.includes(subStr[1])){
            return false;
        }
    }
    return true;
}
