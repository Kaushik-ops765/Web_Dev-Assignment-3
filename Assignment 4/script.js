
let studentName = "Aman";
let marks1 = 85;
let marks2 = 78;
let marks3 = 92;


let total = marks1 + marks2 + marks3;
let percentage = (total / 300) * 100;

console.log("Student Name: " + studentName);
console.log("Total Marks: " + total + " / 300");
console.log("Percentage: " + percentage.toFixed(2) + "%");

// (c) if / else if / else for grade
let grade;
if (percentage >= 75) {
  grade = "A";
} else if (percentage >= 60) {
  grade = "B";
} else if (percentage >= 40) {
  grade = "C";
} else {
  grade = "Fail";
}
console.log("Grade: " + grade);

// (d) Comparison + logical operators for scholarship
if (percentage > 80 && marks1 > 60 && marks2 > 60 && marks3 > 60) {
  console.log("Eligible for scholarship");
} else {
  console.log("Not eligible for scholarship");
}

// (e) for loop: even numbers 1 to 20 and their sum
let evenSum = 0;
console.log("Even numbers from 1 to 20:");
for (let i = 1; i <= 20; i++) {
  if (i % 2 === 0) {
    console.log(i);
    evenSum += i;
  }
}
console.log("Sum of even numbers: " + evenSum);