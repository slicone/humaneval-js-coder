//Input to this function is a string representing musical notes in a special ASCII format.
// Your task is to parse this string and return array of integers corresponding to how many beats does each
// not last.
// Here is a legend:
// 'o' - whole note, lasts four beats
// 'o|' - half note, lasts two beats
// '.|' - quater note, lasts one beat
// >>> parse_music("o o| .| o| o| .| .| .| .| o o")
// [4, 2, 1, 2, 2, 1, 1, 1, 1, 4, 4]
function parse_music(music_string){
 
    let result = [];
    for(let i=0; i<music_string.length; i++){
        switch(music_string[i]){
            case "o":
                result.push(4);
                break;
            case "o|":
                result.push(2);
                break;
            case ".|":
                result.push(1);
                break;
        }
    }
    return result;
}
