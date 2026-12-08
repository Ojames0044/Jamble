// Assignment Number One
let age = 12;
if (age < 12){
  console.log("Ticket Price is #1000");
}else if (age >= 12 && age <= 17){
  console.log("Ticket Price is #1500");
}else {
  console.log("Ticket Price is #2500");
}

// Assignment Number Two

let temperature = 21;
if (temperature < 20){
  console.log("It's cold.");
}else if (temperature >= 20 && temperature <= 30){
  console.log("The weather is warm.");
}else {
  console.log("It's hot.");
}

// Assignment Number Three

let orderAmount = 100000;
if (orderAmount >= 50000){
  console.log("Delivery Fee : Free");
}else if (orderAmount >= 20000 && orderAmount <= 49999){
  console.log("Delivery Fee : #1000");
}else {
  console.log("Delivery Fee : #2000")
}

// Assignment Number Four
let employeeSalary = 77000;
let yearOfService = 12;

if (yearOfService >= 10){
  bonus = employeeSalary * 0.2;
  console.log(`20% bonus : #${bonus} `);
}else if (yearOfService >= 5 && yearOfService <= 9){
  bonus = employeeSalary * 0.1;
  console.log(`10% bonus : #${bonus} `);
}else {
  console.log(`No bonus`);
}

// Assignment Number Five
let waterLevel = 65;

if (waterLevel <= 20){
  console.log("Ater level is low.");
}else if (waterLevel >= 21 && waterLevel <= 70){
  console.log("Water level is moderate.");
} else if (waterLevel >= 71 && waterLevel <= 100){
  console.log("Water tank is almost full.")
}