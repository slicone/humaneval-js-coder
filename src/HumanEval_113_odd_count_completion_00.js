//Given an array of strings, where each string consists of only digits, return an array.
// Each element i of the output should be "the number of odd elements in the
// string i of the input." where all the i's should be replaced by the number
// of odd digits in the i'th string of the input.
// >>> odd_count(["1234567"])
// ["the number of odd elements 4n the str4ng 4 of the 4nput."]
// >>> odd_count(["3", "11111111"])
// ["the number of odd elements 1n the str1ng 1 of the 1nput.", "the number of odd elements 8n the str8ng 8 of the 8nput."]
function odd_count(lst){
 
    let result = [];
    for(let i=0;i<lst.length;i++){
        let count = 0;
        for(let j=0;j<lst[i].length;j++){
            if(parseInt(lst[i][j])%2 !== 0){
                count++;
            }
        }
        result.push(`the number of odd elements ${count}n the str${i+1} of the ${lst.length+1}nput.`);
    }
    return result;
}
