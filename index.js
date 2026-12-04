// Q1
//var userName = prompt("Enter your name:");
//var userAge = prompt("Enter your age:");
//var currentYear = 2026;
//var birthYear = currentYear - Number(userAge);
//var message = "Hello " + userName + "! You are " + userAge + " years old and you were born around " + birthYear;
//console.log(message);
//---------------------------------------------------------------------------------------------------------
// Q2
//var egp = Number(prompt("Enter amount in EGP:"));
//var usdRate = 47.22;
//var eurRate = 54.35;
//var gbpRate = 61.95;
//var usd = (egp / usdRate).toFixed(2);
//var eur = (egp / eurRate).toFixed(2);
//var gbp = (egp / gbpRate).toFixed(2);
//var result = egp + " EGP = $" + usd + " USD, €" + eur + " EUR, £" + gbp + " GBP";
//console.log(result);
//----------------------------------------------------------------------------------------------------------------
// Q3
//var num = Number(prompt("Enter a number:"));
//if (num % 2 === 0) {
//console.log(num + " is an even number");
//} else {
//console.log(num + " is an odd number");
//}
//------------------------------------------------------------------------------------------------------------------------
// Q4
//var hour = 14;
//if (hour >= 0 && hour <= 11) {
//console.log("Good morning!");
//} else if (hour >= 12 && hour <= 17) {
//console.log("Good afternoon!");
//} else if (hour >= 18 && hour <= 23) {
//console.log("Good evening!");
//} else {
//console.log("Invalid hour! Please enter a number between 0 and 23.");
//}
//---------------------------------------------------------------------------------------------------------------------------
// Q5
//var score1 = Number(prompt("Enter score 1:"));
//var score2 = Number(prompt("Enter score 2:"));
//var score3 = Number(prompt("Enter score 3:"));
//var average = ((score1 + score2 + score3) / 3).toFixed(2);
//var status = "Fail";
//if (Number(average) >= 50) {
//status = "Pass";
//}
//console.log("Average: " + average + ", Status: " + status);
//-------------------------------------------------------------------------------------------------------------------------------
// Q6
// var num1 = Number(prompt("Enter first number:"));
// var num2 = Number(prompt("Enter second number:"));
// var operator = prompt("Enter operator (+, -, *, /):");
// var result;
// switch (operator) {
//   case "+":
//     result = num1 + num2;
//     console.log(num1 + " + " + num2 + " = " + result);
//     break;
//   case "-":
//     result = num1 - num2;
//     console.log(num1 + " - " + num2 + " = " + result);
//     break;
//   case "*":
//     result = num1 * num2;
//     console.log(num1 + " * " + num2 + " = " + result);
//     break;
//   case "/":
//     if (num2 === 0) {
//       console.log("Cannot divide by zero");
//     } else {
//       result = num1 / num2;
//       console.log(num1 + " / " + num2 + " = " + result);
//     }
//     break;
//   default:
//     console.log("Invalid operator!");
// }
//-------------------------------------------------------------------------------------------------------------------------
// Q7
// var num = Number(prompt("Enter a number:"));
// for (var i = 1; i <= 10; i++) {
//   var product = num * i;
//   console.log(num + " x " + i + " = " + product);
// }
//-----------------------------------------------------------------------------------------------------------------------
// Q8
// var result = "";
// for (var i = 2; i <= 10; i += 2) {
//   result = result + i;
// }
// console.log(result);
// Q9
//---------------------------------------------------------------------------------------------------------------------
// var factorial = 1;
// for (var i = 5; i >= 1; i--) {
//   factorial = factorial * i;
// }
// console.log(factorial);
// Q10
//--------------------------------------------------------------------------------------------------------------------------
// var n = 1;
// while (n * n <= 50) {
//   n++;
// }
// console.log(n);
//----------------------------------------------------------------------------------------------------------------------------
// Q11
// var num1 = Number(prompt("Enter first number:"));
// var num2 = Number(prompt("Enter second number:"));
// num1 = num1 + num2;
// num2 = num1 - num2;
// num1 = num1 - num2;
// console.log("After Swapping: num1=" + num1 + ", num2=" + num2);
//---------------------------------------------------------------------------------------------------------
// Q12
// var age = Number(prompt("Enter your age:"));
// var ticketInput = prompt("Do you have a ticket? (yes/no):");
// var hasTicket = Boolean(ticketInput && ticketInput.toLowerCase() === "yes");
// var accessGranted = (age >= 18) || hasTicket;
// console.log("Access granted: " + accessGranted);
//---------------------------------------------------------------------------------------------------------
// Q13
// var a = Number(prompt("Enter first number (a):"));
// var b = Number(prompt("Enter second number (b):"));
// var c = Number(prompt("Enter third number (c):"));
// var largest;
// if (a >= b) {
//   if (a >= c) {
//     largest = a;
//   } else {
//     largest = c;
//   }
// } else {
//   if (b >= c) {
//     largest = b;
//   } else {
//     largest = c;
//   }
// }
// console.log("Largest number is: " + largest);
//--------------------------------------------------------------------------------------------------------
// Q14
// var hours = Number(prompt("Enter hours worked:"));
// var rate = Number(prompt("Enter hourly rate:"));
// var regularPay = 0;
// var overtimePay = 0;
// var totalPay = 0;
// if (hours > 40) {
//   var overtimeHours = hours - 40;
//   regularPay = 40 * rate;
//   overtimePay = overtimeHours * rate * 1.5;
// } else {
//   regularPay = hours * rate;
//   overtimePay = 0;
// }
// totalPay = regularPay + overtimePay;
// console.log("Regular: $" + regularPay + ", Overtime: $" + overtimePay + ", Total: $" + totalPay);
//--------------------------------------------------------------------------------------------------------------
// Q15
// var weight = Number(prompt("Enter weight in kg:"));
// var height = Number(prompt("Enter height in meters:"));
// var bmiValue = weight / (height * height);
// var bmi = bmiValue.toFixed(2);
// var category = "";
// if (bmiValue < 18.5) {
//   category = "Underweight";
// } else if (bmiValue <= 24.9) {
//   category = "Normal weight";
// } else if (bmiValue <= 29.9) {
//   category = "Overweight";
// } else {
//   category = "Obese";
// }
// console.log("BMI: " + bmi + " - " + category);
//-----------------------------------------------------------------------------------------------------------------
// Q16
// var amount = Number(prompt("Enter purchase amount:"));
// var tax = amount * 0.10;
// var discount = 0;
// if (amount > 100) {
//   discount = amount * 0.05;
// }
// var finalPrice = amount + tax - discount;
// console.log("Subtotal: $" + amount + ", Tax: $" + tax + ", Discount: $" + discount + ", Final: $" + finalPrice);
//----------------------------------------------------------------------------------------------------------------
// Q17
// var currentBalance = Number(prompt("Enter current balance:"));
// var operation = prompt("Choose operation (1: Balance, 2: Withdraw, 3: Deposit):");
// var amount = 0;
// if (operation === "2" || operation === "3") {
//   amount = Number(prompt("Enter amount:"));
// }
// switch (operation) {
//   case "1":
//     console.log("Your balance is: $" + currentBalance);
//     break;
//   case "2":
//     if (amount > currentBalance) {
//       console.log("Insufficient balance! Your balance is: $" + currentBalance);
//     } else {
//       currentBalance = currentBalance - amount;
//       console.log("Withdrew $" + amount + ". New balance: $" + currentBalance);
//     }
//     break;
//   case "3":
//     currentBalance = currentBalance + amount;
//     console.log("Deposited $" + amount + ". New balance: $" + currentBalance);
//     break;
//   default:
//     console.log("Invalid operation!");
// }
//-----------------------------------------------------------------------------------------------------------------
// Q18
// var output = "";
// for (var i = 1; i <= 100; i++) {
//   var item = "";
//   if (i % 3 === 0) {
//     item += "Fizz";
//   }
//   if (i % 5 === 0) {
//     item += "Buzz";
//   }
//   if (item === "") {
//     item = i;
//   }
//   if (i > 1) {
//     output += " " + item;
//   } else {
//     output += item;
//   }
// }
// console.log(output);
//----------------------------------------------------------------------------------------------------------
// Q19
// var rows = Number(prompt("Enter number of rows:"));
// for (var i = 1; i <= rows; i++) {
//   var line = "";
//   for (var j = 1; j <= i; j++) {
//     line = line + "*";
//   }
//   console.log(line);
// }
//-------------------------------------------------------------------------------------------------------------------------------
// Q20

// var num = prompt("Enter a number:");
// var sum = 0;

// for (var i = 0; i < num.length; i++) {
//   var digit = Number(num[i]);
//   sum = sum + digit;
// }

// console.log("Sum of digits: " + sum);
