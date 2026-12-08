 /*function add(a,b){
let a = 10;
 let b = 20;
 let c = a - b; 
 console.log(c);
}
add()

function add(a,b){
 let a = 120;
 let b = 20;
 let c = a / b; 
 console.log(c);
}
add()

function add(a,b){
 let a = 100;
 let b = 12;
 let c = a * b; 
 console.log(c);
}
add()

function add(a,b){
 let a = 10;
 let b = 2;
 let c = a % b; 
 console.log(c);
}
add()



function greet(){
  console.log(name);
  return `WELCOME TO OUR SITE DEAR ${name}`
  console.log('HIIIIIIII');
}

console.log(greet('Esther'));
console.log(greet('Titi'));
console.log(greet('James')); 

function ageChecker(age){
  if(age <= 18){
    return "You be Egbon"
    }else {
      return "Small pikin"
      
  }

};


console.log(ageChecker(14))
console.log(ageChecker(16)) 
console.log(ageChecker(18))
console.log(ageChecker(24))

//ARROW FUNCTION
function multiply(a,b){ return a * b}

const multiply2 = function(a, b){ return a * b;};

const multiply3 = (a, b) => {return a * b};



const  multiply3 = (a, b) => {return a * b;};
const oneline = (name) => `HIIIII ${name}`;
const double = num => num * 2;

console.log(multiply3(4, 5));
console.log(oneline('Ojames'));
console.log(double(25))*/

const grader = (score)=> {
  if(score>=70){
    return 'Grade A'
  }else if(score>=50){
    return 'Grade B'
  }else if(score >=30){
    return 'Grade C'
  }else {
    return 'Grade F'
  }
}
console.log(grader(75))
console.log(grader(35))
console.log(grader(57))
console.log(grader(98))
console.log(grader(15))

//global scope
let schoolFees;
const payFees = ()=>{
  schoolFees = 5000
  return schoolFees
}

console.log(payFees());
console.log('this is school fee ' + schoolFees);

//local scope
const payFees2 = ()=> {
  let schoolFees2 = 5000
  return schoolFees2
}

console.log(payFees2());
