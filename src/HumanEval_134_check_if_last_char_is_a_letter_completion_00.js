//Create a function that returns true if the last character
// of a given string is an alphabetical character and is not
// a part of a word, and false otherwise.
// Note: "word" is a group of characters separated by space.
// Examples:
// >>> check_if_last_char_is_a_letter("apple pie")
// false
// >>> check_if_last_char_is_a_letter("apple pi e")
// true
// >>> check_if_last_char_is_a_letter("apple pi e ")
// false
// >>> check_if_last_char_is_a_letter("")
// false
function check_if_last_char_is_a_letter(txt){

    let lastChar = txt.charAt(txt.length - 1);
    let isLetter = /^[a-zA-Z]$/.test(lastChar);

    // Check if the last character is not part of a word
    if (isLetter && !txt.includes(' ')) {
        return true;
    } else {
        return false;
    }
}
