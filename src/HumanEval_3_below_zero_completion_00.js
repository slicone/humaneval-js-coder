//You're given an array of deposit and withdrawal operations on a bank account that starts with
// zero balance. Your task is to detect if at any point the balance of account fallls below zero, and
// at that point function should return true. Otherwise it should return false.
// >>> below_zero([1, 2, 3])
// false
// >>> below_zero([1, 2, -4, 5])
// true
function below_zero(operations){

    let balance = 0;
    for(let i=0; i<operations.length; i++){
        balance += operations[i];
        if(balance < 0){
            return true;
        }
    }
    return false;
}
