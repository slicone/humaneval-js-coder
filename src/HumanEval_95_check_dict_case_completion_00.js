//Given an object, return true if all keys are strings in lower 
// case or all keys are strings in upper case, else return false.
// The function should return false is the given object is empty.
// Examples:
// >>> check_dict_case({"a": "apple", "b": "banana"})
// true
// >>> check_dict_case({"a": "apple", "A": "banana", "B": "banana"})
// false
// >>> check_dict_case({"a": "apple", 8: "banana", "a": "apple"})
// false
// >>> check_dict_case({"Name": "John", "Age": "36", "City": "Houston"})
// false
// >>> check_dict_case({"STATE": "NC", "ZIP": "12345"})
// true
function check_dict_case(dict){

    let lowerCase = true;
    let upperCase = true;

    for(let key in dict){
        if(typeof key !== 'string'){
            return false;
        }
        if(key.toLowerCase() !== key){
            lowerCase = false;
        }
        if(key.toUpperCase() !== key){
            upperCase = false;
        }
    }

    return lowerCase || upperCase;
}
