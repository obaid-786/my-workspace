let arr =[2,3,5,67,75,76,86,87];
const filt = (arr,num)=>{
    for(let i =0; i<arr.length; i++){
        if (arr[i]> num){
            // console.log(arr[i]);
        }
    }
}
filt(arr, 70);
let act_net = [
    {name:"elon_musk",networth:200},
    {name:"bill_gates",networth:100},
    {name:"jeff_bezos",networth:150}
];
let res = act_net.filter(act_net => act_net.networth > 120).forEach(act_net => console.log(act_net.name));
console.log(res);
let filt_arr = [1,2,3,4,5,6,23,36,45];
const du = filt_arr.map(num => num *2);
console.log(du);
console.log(filt_arr.reduce((acc,cur)=> acc + cur,0));
// console.log(filt_arr.filter(num => num < 37 && num > 3));
// 7_object_fil.innerHTML = "<h1>Object filter</h1>";
// 7_object_fil.innerHTML += '<h2>' + JSON.stringify(res) + '</h2>';
