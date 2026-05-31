//Input to this function is a string represented multiple groups for nested parentheses separated by spaces.
// For each of the group, output the deepest level of nesting of parentheses.
// E.g. (()()) has maximum two levels of nesting while ((())) has three.
// >>> parse_nested_parens("(()()) ((())) () ((())()())")
// [2, 3, 1, 3]
function parse_nested_parens(paren_string){

    let result = [];
    let current_depth = 0;
    let max_depth = 0;

    for(let i=0; i<paren_string.length; i++){
        if(paren_string[i] === '('){
            current_depth++;
            max_depth = Math.max(max_depth, current_depth);
        } else if(paren_string[i] === ')'){
            current_depth--;
        }
        if(current_depth === 0 && max_depth > 0){
            result.push(max_depth);
            max_depth = 0;
        }
    }

    return result;
}
