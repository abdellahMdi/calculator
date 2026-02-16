// numbers
let one = document.getElementById("one");
let two = document.getElementById("two");
let three = document.getElementById("three");
let four = document.getElementById("four");
let five = document.getElementById("five");
let six = document.getElementById("six");
let seven = document.getElementById("seven");
let eigth = document.getElementById("eigth");
let nine = document.getElementById("nine");
let zero = document.getElementById("zero");
let numbers = document.getElementsByClassName("number");

// operations
let plus = document.getElementById("plus");
let minus = document.getElementById("minus");
let multi = document.getElementById("multipli");
let divide = document.getElementById("divide");
let fact = document.getElementById("fact");
let ras = document.getElementById("ras");
let equal = document.getElementById("equal");


// input
let input = document.querySelector("input");
let affichage = document.getElementById("affichage");



// input.addEventListener("input",() => {
//      const allowedChars = '0123456789 +-!*x/'
//      let inp = input.value;
//     for(let i=0;i< inp.length;i++){
//         for(let j=0;j<allowedChars.length;j++){
//             if(inp[i] == allowedChars[j]){
//                 break;
//             }else if(j == allowedChars.length){
//                 inp.slice(i,1)
//             }
//         }
//     }
//     affichage.textContent = inp;
// })
input.addEventListener("input",() => {
    const allowedChars = '0123456789 +-!*x/'; // Define allowed special characters
  this.value = this.value
    .split('')
    .filter(char => allowedChars.includes(char))
    .join('');
})