//Given a string text, replace all spaces in it with underscores, 
// and if a string has more than 2 consecutive spaces, 
// then replace all consecutive spaces with - 
// >>> fix_spaces(" Example")
// "Example"
// >>> fix_spaces(" Example 1")
// "Example_1"
// >>> fix_spaces(" Example 2")
// "_Example_2"
// >>> fix_spaces(" Example 3")
// "_Example-3"
function fix_spaces(text){

    let result = '';
    for(let i=0; i<text.length; i++){
        if(text[i] === ' '){
            if(i>0 && text[i-1] !== ' '){
                result += '_';
            }
        }else{
            result += text[i];
        }
    }
    return result;
}
