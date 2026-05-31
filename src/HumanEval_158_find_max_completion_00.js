//Write a function that accepts an array of strings.
// The array contains different words. Return the word with maximum number
// of unique characters. If multiple strings have maximum number of unique
// characters, return the one which comes first in lexicographical order.
// >>> find_max(["name", "of", "string"])
// "string"
// >>> find_max(["name", "enam", "game"])
// "enam"
// >>> find_max(["aaaaaaa", "bb", "cc"])
// "aaaaaaa"
function find_max(words){

    let maxUnique = 0;
    let result = "";
    
    for(let i=0; i<words.length; i++){
        let uniqueChars = new Set(words[i]).size;
        
        if(uniqueChars > maxUnique || (uniqueChars === maxUnique && words[i] < result)){
            maxUnique = uniqueChars;
            result = words[i];
        }
    }
    
    return result;
}
