//Find how many times a given substring can be found in the original string. Count overlaping cases.
// >>> how_many_times("", "a")
// 0
// >>> how_many_times("aaa", "a")
// 3
// >>> how_many_times("aaaa", "aa")
// 3
function how_many_times(string, substring){

    let count = 0;
    for(let i=0; i<string.length-substring.length+1; i++){
        if(string.substring(i,i+substring.length) === substring){
            count++;
        }
    }
    return count;
}
