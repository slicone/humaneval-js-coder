//For a given string, flip lowercase characters to uppercase and uppercase to lowercase.
// >>> flip_case("Hello")
// "hELLO"
function flip_case(string){

    let result = "";
    for(let i=0;i<string.length;i++){
        if(string[i] === string[i].toUpperCase()){
            result += string[i].toLowerCase();
        }else{
            result += string[i].toUpperCase();
        }
    }
    return result;
}