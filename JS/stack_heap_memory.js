

let user1 = {
    name: "Alice",
    age: 25,
    isMember: true
}
let user2 = user1;
user2.age = 30;

console.log(user1.age);
console.log(user2.age);


let annothername = "Alice";
let annothername2 = annothername;
annothername2 = "Bob"
console.log(annothername);
console.log(annothername2);