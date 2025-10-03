//Zadanie 1

// let i = 0;
// let countEven = 0;
// let countOdd = 0;
// for(i = 1; i <= 50; i++){
//     if (i % 2 === 0){
//         countEven++;
//     } else {
//         countOdd++;
//     }
// }
// console.log(`Total of Even numbers is ${countEven}`)
// console.log(`Total of Odd numbers is ${countOdd}`)

//Zadanie 2

// let num = window.prompt("Enter a number.");
// let factorial = 1;
// for (i = 1; i <= num; i++){
//     factorial *= i; 
// }
// console.log(`Factorial of ${num} is ${factorial}`)

//Zadanie 3

// let num = window.prompt("Enter a number to multiply");
// let multiply = 0;
// for (i = 1; i <= 10; i++){
//     multiply = num * i;
//     console.log(`${num} * ${i} = ${multiply}`);
// }

//Zadanie 4

// let num = prompt("Введите число: ")
// let i = 1;
// while(i!=num){
//     i++
// }

// console.log(i)

//zadanie 5

// const start = 1
// const end = 100

// for(let i = 1; i <= 100; i++){
//     if (i % 3 == 0){
//         console.log("Fizz")
//     }
//     else if (i % 5 == 0){
//         console.log("Buzz") 
//     }
//     else if(i % 15 == 0){
//         console.log("FizzBuzz")
//     }
//     else{
//         console.log(`${i}`)
//     }
// }

//zadanie 6

// let n = prompt("Введите число: ")
// let n = 5
// let a = 0
// let b = 1
// let res= " "

// for (let i=0; i<n ; i++){
//     if (i == 0){
//         res += a
//     }
//     else if (i===1){
//         res +=" ,  "+ b
//     }
//     else {
//         let next = a + b
//         res += " ,  " + next
//         a = b
//         b = next
//     }
// }

// console.log(res)
