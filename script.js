// 1. Input Collection: Using prompt() to collect marks for 5 subjects
// Number() is used to convert the string input from prompt to a numerical value
let subject1 = Number(prompt("Enter marks for Subject 1:"));
let subject2 = Number(prompt("Enter marks for Subject 2:"));
let subject3 = Number(prompt("Enter marks for Subject 3:"));
let subject4 = Number(prompt("Enter marks for Subject 4:"));
let subject5 = Number(prompt("Enter marks for Subject 5:"));

// 2. Total Calculation: Adding individual marks of each subject
let totalMarks = subject1 + subject2 + subject3 + subject4 + subject5;

// 3. Average Calculation: Dividing the total marks by the number of subjects (5)
let averageScore = totalMarks / 5;

// Variable to store the assigned grade
let grade = "";

// 4. Grade Calculation: Using if-else statements based on the average score
if (averageScore >= 90) {
    grade = "A+";
} else if (averageScore >= 80 && averageScore < 90) {
    grade = "A";
} else if (averageScore >= 70 && averageScore < 80) {
    grade = "B";
} else if (averageScore >= 60 && averageScore < 70) {
    grade = "C";
} else if (averageScore >= 50 && averageScore < 60) {
    grade = "D";
} else {
    grade = "F";
}

// 5. Displaying Results: Showing the total, average, and grade in an alert box
alert(
    "--- Grade Calculator Results ---\n" +
    "Total Marks: " + totalMarks + "\n" +
    "Average Score: " + averageScore.toFixed(2) + "\n" +
    "Assigned Grade: " + grade
);