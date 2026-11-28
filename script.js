// ==========================================
// 1. Personalized Greeting
// ==========================================

// let userName = prompt("Enter your name:");
// let userAge = Number(prompt("Enter your age:"));
// let currentYear = 2026; // or new Date().getFullYear()
// let birthYear = currentYear - userAge;
// console.log("Hello " + userName + "! You are " + userAge + " years old and you were born around " + birthYear);



// ==========================================
// 2. Currency Converter
// ==========================================

// let egp = Number(prompt("Enter amount in EGP:"));
// let usd = (egp / 47.22).toFixed(2);
// let eur = (egp / 54.35).toFixed(2);
// let gbp = (egp / 61.95).toFixed(2);
// console.log(egp + " EGP = $" + usd + " USD, €" + eur + " EUR, £" + gbp + " GBP");



// ==========================================
// 3. Even or Odd Checker
// ==========================================

// let numCheck = Number(prompt("Enter a number:"));
// if (numCheck % 2 === 0) {
//     console.log(numCheck + " is an even number");
// } else {
//     console.log(numCheck + " is an odd number");
// }



// ==========================================
// 4. Time of Day Greeting
// ==========================================

// let hour = 14; // change num between 0,23
// if (hour >= 0 && hour <= 11) {
//     console.log("Good morning!");
// } else if (hour >= 12 && hour <= 17) {
//     console.log("Good afternoon!");
// } else if (hour >= 18 && hour <= 23) {
//     console.log("Good evening!");
// } else {
//     console.log("Invalid hour!");
// }



// ==========================================
// 5. Average Score Calculator
// ==========================================

// let score1 = Number(prompt("Enter first score:"));
// let score2 = Number(prompt("Enter second score:"));
// let score3 = Number(prompt("Enter third score:"));
// let avg = (score1 + score2 + score3) / 3;
// let status = avg >= 50 ? "Pass" : "Fail";
// console.log("Average: " + avg.toFixed(2) + ", Status: " + status);



// ==========================================
// 6. Simple Calculator
// ==========================================

// let num1 = Number(prompt("Enter first number:"));
// let num2 = Number(prompt("Enter second number:"));
// let operator = prompt("Enter operator (+, -, *, /):");
// let result;

// switch (operator) {
//     case "+":
//         result = num1 + num2;
//         console.log(num1 + " + " + num2 + " = " + result);
//         break;
//     case "-":
//         result = num1 - num2;
//         console.log(num1 + " - " + num2 + " = " + result);
//         break;
//     case "*":
//         result = num1 * num2;
//         console.log(num1 + " * " + num2 + " = " + result);
//         break;
//     case "/":
//         if (num2 !== 0) {
//             result = num1 / num2;
//             console.log(num1 + " / " + num2 + " = " + result);
//         } else {
//             console.log("Cannot divide by zero");
//         }
//         break;
//     default:
//         console.log("Invalid operator");
// }



// ==========================================
// 7. Multiplication Table
// ==========================================

// let tableNum = Number(prompt("Enter a number for multiplication table:"));
// for (let i = 1; i <= 10; i++) {
//     console.log(tableNum + " x " + i + " = " + (tableNum * i));
// }



// ==========================================
// 8. Even Numbers Printer
// ==========================================

// let evens = "";
// for (let i = 2; i <= 10; i += 2) {
//     evens += i + " ";
// }
// console.log(evens.trim());



// ==========================================
// 9. Factorial Calculator
// ==========================================

// let factorial = 1;
// for (let i = 5; i >= 1; i--) {
//     factorial *= i;
// }
// console.log(factorial);



// ==========================================
// 10. Smallest Integer Finder
// ==========================================

// let n = 1;
// while (n * n <= 50) {
//     n++;
// }
// console.log(n);



// ==========================================
// 11. Value Swapper (Without 3rd variable)
// ==========================================

// let swap1 = Number(prompt("Enter first number (num1):"));
// let swap2 = Number(prompt("Enter second number (num2):"));

// swap1 = swap1 + swap2;
// swap2 = swap1 - swap2;
// swap1 = swap1 - swap2;

// console.log("After Swapping: num1=" + swap1 + ", num2=" + swap2);



// ==========================================
// 12. Movie Access Checker
// ==========================================

// let movieAge = Number(prompt("Enter your age:"));
// let ticketInput = prompt("Do you have a ticket? (yes/no)").toLowerCase();
// let hasTicket = (ticketInput === "yes");

// let canEnter = (movieAge >= 18 || hasTicket);
// console.log("Access granted: " + canEnter);



// ==========================================
// 13. Largest Number Finder (Nested if)
// ==========================================

// let a = Number(prompt("Enter first number (a):"));
// let b = Number(prompt("Enter second number (b):"));
// let c = Number(prompt("Enter third number (c):"));
// let largest;

// if (a >= b) {
//     if (a >= c) {
//         largest = a;
//     } else {
//         largest = c;
//     }
// } else {
//     if (b >= c) {
//         largest = b;
//     } else {
//         largest = c;
//     }
// }
// console.log("Largest number is: " + largest);



// ==========================================
// 14. Salary Calculator
// ==========================================

// let hours = Number(prompt("Enter hours worked:"));
// let rate = Number(prompt("Enter hourly rate:"));
// let regularPay = 0;
// let overtimePay = 0;

// if (hours > 40) {
//     regularPay = 40 * rate;
//     overtimePay = (hours - 40) * (rate * 1.5);
// } else {
//     regularPay = hours * rate;
//     overtimePay = 0;
// }

// let totalSalary = regularPay + overtimePay;
// console.log("Regular: $" + regularPay + ", Overtime: $" + overtimePay + ", Total: $" + totalSalary);



// ==========================================
// 15. BMI Calculator
// ==========================================

// let weight = Number(prompt("Enter weight in kg:"));
// let height = Number(prompt("Enter height in meters:"));
// let bmi = weight / (height * height);
// let category = "";

// if (bmi < 18.5) {
//     category = "Underweight";
// } else if (bmi >= 18.5 && bmi <= 24.9) {
//     category = "Normal weight";
// } else if (bmi >= 25 && bmi <= 29.9) {
//     category = "Overweight";
// } else {
//     category = "Obese";
// }
// console.log("BMI: " + bmi.toFixed(2) + " - " + category);



// ==========================================
// 16. Shopping Cart Total
// ==========================================

// let amount = Number(prompt("Enter purchase amount:"));
// let tax = amount * 0.10;
// let discount = 0;

// if (amount > 100) {
//     discount = amount * 0.05;
// }

// let finalPrice = amount + tax - discount;
// console.log("Subtotal: $" + amount + ", Tax: $" + tax + ", Discount: $" + discount + ", Final: $" + finalPrice);

// ==========================================
// 17. ATM Simulator
// ==========================================

// let currentBalance = 500;
// let operation = Number(prompt("Choose operation (1: Balance, 2: Withdraw, 3: Deposit):"));

// switch (operation) {
//     case 1:
//         console.log("Your balance is: $" + currentBalance);
//         break;
//     case 2:
//         let withdrawAmount = Number(prompt("Enter amount to withdraw:"));
//         if (withdrawAmount <= currentBalance) {
//             currentBalance -= withdrawAmount;
//             console.log("Withdrew $" + withdrawAmount + ". New balance: $" + currentBalance);
//         } else {
//             console.log("Insufficient funds!");
//         }
//         break;
//     case 3:
//         let depositAmount = Number(prompt("Enter amount to deposit:"));
//         currentBalance += depositAmount;
//         console.log("Deposited $" + depositAmount + ". New balance: $" + currentBalance);
//         break;
//     default:
//         console.log("Invalid operation");
// }


// ==========================================
// 18. FizzBuzz
// ==========================================

// let fizzBuzzOutput = "";
// for (let i = 1; i <= 100; i++) {
//     if (i % 3 === 0 && i % 5 === 0) {
//         fizzBuzzOutput += "FizzBuzz ";
//     } else if (i % 3 === 0) {
//         fizzBuzzOutput += "Fizz ";
//     } else if (i % 5 === 0) {
//         fizzBuzzOutput += "Buzz ";
//     } else {
//         fizzBuzzOutput += i + " ";
//     }
// }
// console.log(fizzBuzzOutput.trim());





// ==========================================
// 19. Star Pattern Printer
// ==========================================

// let rows = Number(prompt("Enter number of rows:"));
// for (let i = 1; i <= rows; i++) {
//     let stars = "";
//     for (let j = 1; j <= i; j++) {
//         stars += "* ";
//     }
//     console.log(stars.trim());
// }
  


// ==========================================
// 20. Sum of Digits
// ==========================================

// let numStr = prompt("Enter a number:");
// let sumDigits = 0;

// for (let i = 0; i < numStr.length; i++) {
//     sumDigits += Number(numStr[i]);
// }
// console.log("Sum of digits: " + sumDigits);
