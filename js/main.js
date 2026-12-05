// //1.Personalized Greeting

// // var userName = window.prompt("What is your name?");
// // var age = window.prompt("How old are you?");
// // var birthYear = 2026 - age;

// // console.log(
// //   "Hello " +
// //     userName +
// //     "! You are " +
// //     age +
// //     " years old and you were born around " +
// //     birthYear,
// // );

// //2.Currency Converter

// // var moneyEgp = window.prompt("Enter amount in EGP");
// // var moneyUsd = moneyEgp / 47.22;
// // var moneyEur = moneyEgp / 54.35;
// // var moneyGbp = moneyEgp / 61.95;

// // console.log(
// //   moneyEgp +
// //     " EGP = $" +
// //     moneyUsd.toFixed(2) +
// //     " USD, " +
// //     "€" +
// //     moneyEur.toFixed(2) +
// //     " EUR, " +
// //     "£" +
// //     moneyGbp.toFixed(2) +
// //     " GBP",
// // );

// //3.Even or Odd Checker
// // var num = Number(window.prompt("Enter a number"));
// // if (num % 2 === 0) {
// //   console.log(num + " is an even number");
// // } else {
// //   console.log(num + " is an odd number");
// // }

// //4.Time of Day Greeting
// // var hour = 12;
// // if (hour <= 11) {
// //   console.log("Good morning!");
// // } else if (hour >= 12 && hour <= 17) {
// //   console.log("Good afternoon!");
// // } else {
// //   console.log("Good evening!");
// // }

// //5. Average Score Calculator
// // var score1 = Number(window.prompt("Enter the first score"));
// // var score2 = Number(window.prompt("Enter the second score"));
// // var score3 = Number(window.prompt("Enter the third score"));
// // var average = (score1 + score2 + score3) / 3;

// // if (average >= 50) {
// //   console.log("Average: " + average.toFixed(2) + " ,status: pass");
// // } else {
// //   console.log("Average: " + average.toFixed(2) + " ,status: fail");
// // }

// //6.Simple Calculator
// // var num1 = Number(window.prompt("Enter first number"));
// // var num2 = Number(window.prompt("Enter second number"));
// // var operator = window.prompt("Enter operator(+ ,- ,* ,/) ");
// // var result;

// // switch (operator) {
// //   case "+":
// //     result = num1 + num2;
// //     break;
// //   case "-":
// //     result = num1 - num2;
// //     break;
// //   case "*":
// //     result = num1 * num2;
// //     break;
// //   case "/":
// //     result = num1 / num2;
// //     break;
// // }
// // console.log(num1 + " " + operator + " " + num2 + " = " + result);

// //7.Multiplication Table
// // var num = Number(window.prompt("Enter a number"));
// // for (var i = 0; i <= 10; i++) {
// //   var result = num * i;
// //   console.log(num + " X " + i + " = " + result);
// // }

// //8. Even Numbers Printer
// // for (var i = 2; i <= 10; i += 2) {
// //   console.log(i);
// // }

// //9.Factorial Calculator
// // var result = 1;
// // for (var i = 1; i <= 5; i++) {
// //   result = result * i;
// // }
// // console.log(result);

// //10.Smallest Integer Finder
// var n = 1;
// while (n * n < 50) {
// n++;
// }
// console.log(n);

// //11.Value swapper
// // var num1 = Number(window.prompt("Enter the first number"));

// // var num2 = Number(window.prompt("Enter the second number"));

// // [num1, num2] = [num2, num1];

// // console.log("After swapping : " + "num1 =" + num1 + ", num2 =" + num2);

// //12.Movie Access Checker
// // var userAge = Number(window.prompt("Enter your age"));
// // var ticketStatus = window.prompt("Do you have a ticket? (yes or no)");
// // var hasTicket = ticketStatus;

// // if (userAge >= 18 || hasTicket === "yes") {
// //   access = true;
// //   console.log("Access granted: " + access);
// // } else {
// //   access = false;
// //   console.log("Access granted: " + access);
// // }

// //13. Largest Number Finder
// // var a = Number(window.prompt("Enter the first number"));
// // var b = Number(window.prompt("Enter the second number"));
// // var c = Number(window.prompt("Enter the third number"));
// // var largest;

// // if (a >= b) {
// //   if (a >= c) {
// //     largest = a;
// //     console.log("largest number is :" + a);
// //   } else {
// //     largest = c;
// //     console.log("largest number is :" + c);
// //   }
// // } else {
// //   if (b >= c) {
// //     largest = b;
// //     console.log("largest number is :" + b);
// //   } else {
// //     largest = c;
// //     console.log("largest number is :" + c);
// //   }
// // }

// //14.Salary Calculator
// // var hours = Number(window.prompt("Enter your worked hours"));
// // var rate = Number(window.prompt("Enter your hourly rate"));
// // var regular;
// // var overtime;
// // var total;
// // if (hours > 40) {
// //   regular = 40 * rate;
// //   overtime = (hours - 40) * rate * 1.5;
// // } else {
// //   regular = hours * rate;
// //   overtime = 0;
// // }

// // total = regular + overtime;
// // console.log(
// //   "Regular :" +
// //     "$" +
// //     regular +
// //     ", Overtime :" +
// //     "$" +
// //     overtime +
// //     ", Total : " +
// //     total,
// // );

// //15.BMI Calculator
// // var weight = Number(window.prompt("Enter your weight"));
// // var height = Number(window.prompt("Enter your height"));
// // var bmi = weight / (height * height);
// // var category;

// // if (bmi >= 18.5 && bmi < 25) {
// //   category = "Normal weight";
// // } else if (bmi < 18.5) {
// //   category = "Underweight";
// // } else if (bmi >= 25 && bmi < 30) {
// //   category = "Overweight";
// // } else {
// //   category = "Obese";
// // }
// // console.log("BMI: " + bmi.toFixed(2) + " - " + category);

// //16. Shopping Cart Total
// // var amount = Number(window.prompt(" Enter purchase amount"));
// // var tax = amount * 0.1;
// // var discount;
// // var finalPrice;

// // if (amount > 100) {
// //   discount = amount * 0.05;
// // }
// // finalPrice = amount + tax - discount;
// // console.log(
// //   "Subtotal :$" +
// //     amount +
// //     ", Tax :$" +
// //     tax +
// //     ", Discount :$" +
// //     discount +
// //     ", Final :$" +
// //     finalPrice,
// // );

// //17.ATM Simulator

// // var operation = Number(window.prompt("1: Balance, 2: Withdraw, 3: Deposit"));
// // var currentBalance = 500;
// // var amount;
// // switch (operation) {
// //   case 1:
// //     console.log("Your balance is : " + currentBalance);
// //     break;
// //   case 2:
// //     amount = Number(window.prompt("Enter amount "));
// //     currentBalance = currentBalance - amount;
// //     console.log(
// //       "Withdraw $" + amount + "." + "New balance : $" + currentBalance,
// //     );
// //     break;
// //   case 3:
// //     amount = Number(window.prompt("Enter amount "));
// //     currentBalance = currentBalance + amount;
// //     console.log(
// //       "Deposite $" + amount + "." + "New balance : $" + currentBalance,
// //     );
// //     break;
// // }

// //18. FizzBuzz
// for (var i = 1; i <= 100; i++) {
//   if (i % 3 === 0 && i % 5 === 0) {
//     console.log("FizzBuzz");
//   } else if (i % 3 === 0) {
//     console.log("Fizz");
//   } else if (i % 5 === 0) {
//     console.log("Buzz");
//   } else {
//     console.log(i);
//   }
// }

//19.Star Pattern Printer
// var row = Number(window.prompt("Enter number of rows"));
// var stars = "";
// for (i = 0; i <= row; i++) {
//   stars = stars + "*";
//   console.log(stars);
// }

//20.Sum of Digits
// var num = window.prompt("Enter a number");
// var sum = 0;
// for (var i = 0; i < num.length; i++) {
//   console.log(num[i]);
//   sum = sum + Number(num[i]);
// }
// console.log("Sum of digits " + sum);
