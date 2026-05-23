
// const rl = require('readline');
// const op = new promises(rl.question,resolve)
// await () => {
    
// }

function tipCalculate (ammount ,tipPer) {
    const tipAmmount = (tipPer/100) * ammount;
    const total = (tipAmmount,ammount) => tipAmmount + ammount ;
    return total(tipAmmount,ammount);
}
console.log(tipCalculate(1000,3))