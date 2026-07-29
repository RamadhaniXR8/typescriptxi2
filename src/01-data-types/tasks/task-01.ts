/**
 * SMK Telkom Malang calculates each student's final score using several assessment components. 
 * Before calculating the final grade, the system stores every assessment score as a separate variable. 
 * The homeroom teacher entered the following information for one student. 
 * The student named Nadia Putri has a student ID of ST2026045. She earned 88.5 on assignments, 
 * 84 on the midterm exam, and 91.5 on the final exam. Because she submitted every assignment before the deadline, 
 * she received an attendance score of 100. The school also records that Nadia participates in extracurricular activities, 
 * so this information should also be stored.
 * 
 * Task:
 * 
 * 1. dentify all values that should be stored as variables.
 * 2. Determine the most appropriate data type for each variable.
 * 3. Create the variable declarations using TypeScript.
 * 4. Display the student data using console.log.
 */

// Step 1: Identify all values that should be stored as variables
// - Student Name
// - Student ID
// - Assignments Score
// - Midterm Exam Score
// - Fianl Exam Score
// - Attendance Score
// - Extracurricular Participation

//  Step 2: Determine the most appropriate data type for each variable.
// - Student Name= String
// - Student ID= String
// - Assignments Score= Number
// - Midterm Exam Score= Number
// - Final Exam Score= Number
// - Attendance Score= Number
// - Extracurricular Participation

// Step 3: Create the variable declarations using TypeScript.
let studentName: String = "Nadia Putri";
let studentID: String = "ST2026045";
let Assignments: Number = 88.5;
let Midtern: Number = 84;
let Final: Number = 91.5;
let Attendance: Number = 100;
let Extracurricular: Boolean = true;

// Step 4: Display the student data using console.log.
console.log("Name: "+studentName);
console.log("Student ID: "+ studentID);
console.log("Assignments Score: "+ Assignments)
console.log("Midtern Score: "+Midtern);
console.log("Final Exam: "+ Final);
console.log("Attandance Score: "+ Attendance)
console.log("Extracurricular"+ Extracurricular)


