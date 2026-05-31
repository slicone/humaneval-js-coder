//Given a string, find out how many distinct characters (regardless of case) does it consist of
// >>> count_distinct_characters("xyzXYZ")
// 3
// >>> count_distinct_characters("Jerry")
// 4
function count_distinct_characters(string){

    let lowerCaseString = string.toLowerCase();
    let uniqueCharacters = new Set(lowerCaseString);
    return uniqueCharacters.size;
}
