let statement = "this the statement this is the";
const letFreq = (str) => {
    let temp ={};
    for( let i= 0; i < statement.length; i++){
        let char = statement[i]
        if (char in temp) {
            temp[char] += 1;
        } else {
            temp[char] = 1;
        }
    }
    return temp;
}
// console.log(letFreq(statement));
let wordfreq = ()=>{
    let temp ={};
    let word = statement.split(' ').forEach((word)=>{
        if(word in temp){
            temp[word] += 1;
        }
        else{
            temp[word] = 1;
        }
    })
    return temp;
}
console.log(wordfreq(statement));
