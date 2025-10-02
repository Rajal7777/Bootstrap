// function sum(...args) {
//     let total = 0;
//     for( a of args) {
//         total += a;
//     }
//     return total;
// }

// console.log(sum(2,2,2))


let breakFast = ["banana","milk","protein"];
let food = ["potato","fries"];

// [].push.apply(breakFast,food);
// console.log(breakFast)

// console.log(breakFast.push(...food))

let food1 = [...food,...breakFast];
console.log(food1)