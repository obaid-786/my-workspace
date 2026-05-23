let no = 23;
console.log(typeof no);
let new_no = new Number(67);
console.log(typeof new_no);
let num_str = new_no.toString();
let str_len = num_str.length;
console.log(str_len);

let num_fixed = new_no.toFixed(2);
console.log(num_fixed);
console.log(typeof num_fixed);

let num_value = new Number(45.145);
console.log(num_value.toPrecision(1));


let no1 = 10000000000;
console.log(no1.toLocaleString('en-IN'));

console.log(Math.ceil(4.2));
console.log(Math.floor(4.7));

console.log(Math.random());