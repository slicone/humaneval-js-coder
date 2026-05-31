//Checks if given string is a palindrome
// >>> is_palindrome("")
// true
// >>> is_palindrome("aba")
// true
// >>> is_palindrome("aaaaa")
// true
// >>> is_palindrome("zbcd")
// false
function is_palindrome(text){

    //Converts text to lower case and removes spaces
    let cleanText = text.toLowerCase().replace(/\s/g, '');
    
    // Checks if the cleaned text is equal to its reverse
    return cleanText === cleanText.split('').reverse().join('');
}
