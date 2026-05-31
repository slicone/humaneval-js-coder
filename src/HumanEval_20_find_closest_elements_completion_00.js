//From a supplied array of numbers (of length at least two) select and return two that are the closest to each
// other and return them in order (smaller number, larger number).
// >>> find_closest_elements([1.0, 2.0, 3.0, 4.0, 5.0, 2.2])
// [2.0, 2.2]
// >>> find_closest_elements([1.0, 2.0, 3.0, 4.0, 5.0, 2.0])
// [2.0, 2.0]
function find_closest_elements(numbers){

    let closest = [numbers[0], numbers[1]];
    for(let i=0; i<numbers.length-1; i++){
        for(let j=i+1; j<numbers.length; j++){
            if(Math.abs(numbers[i]-numbers[j]) < Math.abs(closest[0]-closest[1])){
                closest = [numbers[i], numbers[j]];
            }
        }
    }
    return closest;
}
