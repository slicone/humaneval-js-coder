//Create a function encrypt that takes a string as an argument and
// returns a string encrypted with the alphabet being rotated. 
// The alphabet should be rotated in a manner such that the letters 
// shift down by two multiplied to two places.
// For example:
// >>> encrypt("hi")
// "lm"
// >>> encrypt("asdfghjkl")
// "ewhjklnop"
// >>> encrypt("gf")
// "kj"
// >>> encrypt("et")
// "ix"
function encrypt(s){

    let result = "";
    for(let i=0;i<s.length;i++){
        if(s[i] >= 'a' && s[i] <= 'z'){
            let shifted = (s.charCodeAt(i) - 97 + 2 * 2) % 26 + 97;
            result += String.fromCharCode(shifted);
        }else if(s[i] >= 'A' && s[i] <= 'Z'){
            let shifted = (s.charCodeAt(i) - 65 + 2 * 2) % 26 + 65;
            result += String.fromCharCode(shifted);
        }else{
            result += s[i];
        }
    }
    return result;
}
