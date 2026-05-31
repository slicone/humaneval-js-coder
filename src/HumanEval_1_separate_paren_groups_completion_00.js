//Input to this function is a string containing multiple groups of nested parentheses. Your goal is to
// separate those group into separate strings and return the array of those.
// Separate groups are balanced (each open brace is properly closed) and not nested within each other
// Ignore any spaces in the input string.
// >>> separate_paren_groups("( ) (( )) (( )( ))")
// ["()", "(())", "(()())"]
function separate_paren_groups(paren_string){

    let result = [];
    let current_group = '';
    for(let char of paren_string){
        if(char === '('){
            current_group += char;
        } else if(char === ')'){
            current_group += char;
            if(current_group.length > 0 && current_group[0] === '(' && current_group[current_group.length - 1] === ')'){
                result.push(current_group);
                current_group = '';
            }
        }
    }
    return result;
}
