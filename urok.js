// function greetByTime(hour){
//     if (hour < 12){
//         return "Good Morning";
//     } else if (hour < 18){
//         return "Good afternoon";
//     } else {
//         return "Good evening"
//         }
//     }console.log(greetByTime(16))

//task 1

// const books = {
//     title: "Don Quihot",
//     author: "Miguel De Servante",
//     year: 1605,
//     getsummary: function(){
//         console.log("The book title is " + this.title + "Was written by " + this.author + " And was published in " + this.year)
//     }
// }
// books.getsummary()

//task 2

// const Numbers = [];
// const length = 10;
// const min = 1;
// const max = 100;
// for (let i = 0; i < length; i++){
//     const random = Math.floor(Math.random() * max);
//     Numbers.push(random);
// }
// function getMax(){
//     let getmax1 = Math.max(...Numbers);
//     return getmax1;
// }
// console.log(getMax())

// task 3

// JSONarrayInitial = '{"username" : ["nasty", "krek", "quick"],  "email" : ["saser@gmail.com", "qwertyy@gmail.com", "kriket@gmail.com"]}';
// const jsArray = JSON.parse(JSONarrayInitial)
// console.log(jsArray)