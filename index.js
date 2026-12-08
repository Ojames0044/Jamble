function Person(firstName, lastName, dob){
  this.firstName = firstName;
  this.lastName = lastName;
  this.dob = new Date(dob);
}

const person1 = new Person('Aduragbemi', 'Odelade', '4-14-1998');
const person2 = new Person('James', 'Oloyede', '11-14-1999');
const person3 = new Person('Demilade', 'Olaniyi', '8-16-2001');

console.log(person1)