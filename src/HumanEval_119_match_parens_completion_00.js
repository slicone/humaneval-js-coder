//You are given an array of two strings, both strings consist of open
// parentheses '(' or close parentheses ')' only.
// Your job is to check if it is possible to concatenate the two strings in
// some order, that the resulting string will be good.
// A string S is considered to be good if and only if all parentheses in S
// are balanced. For example: the string '(())()' is good, while the string
// '())' is not.
// Return 'Yes' if there's a way to make a good string, and return 'No' otherwise.
// Examples:
// >>> match_parens(["()(", ")"])
// "Yes"
// >>> match_parens([")", ")"])
// "No"
function match_parens(lst){

  let count = 0;
  for(let i=0; i<lst.length; i++){
    for(let j=0; j<lst[i].length; j++){
      if(lst[i][j] === "("){
        count++;
      }else{
        count--;
      }
      if(count < 0){
        break;
      }
    }
    if(count > 0){
      return "No";
    }
  }
  return "Yes";
}
