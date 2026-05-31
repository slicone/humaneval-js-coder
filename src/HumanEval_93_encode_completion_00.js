//Write a function that takes a message, and encodes in such a 
// way that it swaps case of all letters, replaces all vowels in 
// the message with the letter that appears 2 places ahead of that 
// vowel in the english alphabet. 
// Assume only letters. 
// Examples:
// >>> encode("test")
// "TGST"
// >>> encode("This is a message")
// "tHKS KS C MGSSCGG"
function encode(message){

    let result = '';
    for(let i=0;i<message.length;i++){
        if(message[i] === message[i].toUpperCase()){
            result += message[i].toLowerCase();
        }else{
            result += message[i].toUpperCase();
        }
        if('aeiou'.includes(message[i])){
            switch(message[i]){
                case 'a':result += 'c';break;
                case 'e':result += 'g';break;
                case 'i':result += 'k';break;
                case 'o':result += 'q';break;
                case 'u':result += 'w';break;
            }
        }
    }
    return result;
}