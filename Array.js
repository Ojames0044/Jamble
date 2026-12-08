/*let names = ['James', 'Esther', 'Blessing', 'Titilayo', 'Ephraim'];

names.forEach((name) => {
  console.log('My name is ' + name)
}); 

let arrNum = [1, 2, 3, 4, 5, 6];
arrNum.forEach((num) => {
  console.log(num * 2)
})

let dNum = arrNum.map((num) => {
  return num * 2;
});
console.log(dNum);


let prices = [500, 1200, 800, 3000];
let priceWithVAT = prices.map(function(prices) {
  return prices * 1.1
});

console.log(prices);
console.log(priceWithVAT);


let studentScore = [35, 30, 40, 54, 523, 65, 75 ,78, 95, 72];

const passingScore = studentScore.filter(function(score) {
  return score >= 70;
});
console.log(passingScore);

//FILTER
const failingScore = studentScore.filter((score)  => score >700);
  console.log(failingScore)

//FIND
  let topStudent = studentScore.find(s => s > 70);
  console.log(topStudent);

//FINDINDEX
let topStudentIndex = studentScore.findIndex(s => s > 70);
console.log(topStudentIndex);*/

myNumbers = [10, 15, 20, 25, 30, 35, 40, 45, 50];
//first number
let firstNum = myNumbers.find(n => n < 50);
console.log(firstNum);

//first number
let lastNum = myNumbers.find(n => n > 45);
console.log(lastNum);

//add 55
let newArrays = append.myNumbers(55)
console.log(newArrays);

console.log(myNumbers.pop());

console.log(myNumbers.push(5));


