const arr = [1, 2, 3, 4, 5];
function doubl(arr) {
    let newarr  = [];
    for (let i = 0; i < arr.length; i++) {
        newarr.push(arr[i] * 2);
    }
    return newarr;
}
// console.log(doubl(arr));
const sqr = (arr) => {
    let temp_arr =[];
    for(let i =0; i < arr.length; i++){
        temp_arr.push(arr[i] * arr[i]);
    }
    return temp_arr;
}
// console.log(sqr(arr));
let phrase = " this si my name ";
const letter_counter = (phrase) => {
    let countr =0;
    for (let word in phrase) {
        countr++;
    }
    return countr;
}
// console.log(letter_counter(phrase));

let add = (arr) => {
    let total = 0; 
    for(let i=0; i< arr.length; i++){
        total =total + arr[i];
    }
    return total;
}
// console.log(add(arr));
let arr1 = [1,2,3,4,5,5,6];
function maxi(arr){
    let max = arr1[0];
    for(let i =1; i< arr.length; i++){
        if(arr[i]> max){
            max = arr[i];
        }
    }
    return {max};
}
console.log(maxi(arr1));