const studentName = "Kaviya";
const tamil = 80;
const english = 65;
const maths = 50;
console.log("Student Name:", studentName);
console.log("Tamil:", tamil);
console.log("English:", english);
console.log("Maths:", maths);
const total = tamil + english + maths;
const average = total / 3;
console.log("Total Marks:", total);
console.log("Average:", average);
const passMark = 40;
const result = (tamil >= passMark && english >= passMark && maths >= passMark);

console.log("Result (Pass/Fail):", result);