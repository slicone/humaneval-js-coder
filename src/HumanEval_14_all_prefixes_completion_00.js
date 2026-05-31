//Return array of all prefixes from shortest to longest of the input string
// >>> all_prefixes("abc")
// ["a", "ab", "abc"]
function all_prefixes(string){

    let result = [];
    for(let i=0; i<string.length; i++){
        result.push(string.slice(0, i+1));
    }
    return result;
}
