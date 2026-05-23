let obj = {
    name: "John",
    age: 30,
    city: "New York"
}
// accsessisng object properties
console.log(obj.name);
obj["profession"] = "Developer";
console.log(obj);
console.log(typeof obj)
const arr = [obj,20];
arr.splice(0,0,"Hello");
console.log(arr);
let fun = function(){
    console.log("This is a function");
}
console.log(typeof fun)
