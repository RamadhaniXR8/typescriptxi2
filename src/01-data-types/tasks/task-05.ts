/**
 * A software company records daily employee attendance. 
 * Every attendance record stores the employee's ID, employee name, date, check-in time, check-out time, 
 * total working hours, and whether the employee was present on that day.
 * 
 * Task:
 * 1. Define a proper type for the attendance information.
 * 2. Implement a type that you defined on 3 attendance data.
 * 
 * display the attendance data using console.log.
 */

let id: number;
let name: string;
let date: Date;
let checkin: String;
let checkout: string;

const employee1= {
    id: 909765,
    name: "Agus",
    date:new Date("2026-07-31"),
    checkin: "06:15",
    checkout: "15:15"
}

const employee2= {
    id: 909798,
    name: "Budi",
    date:new Date("2026-07-31"),
    checkin: "05:45",
    checkout: "17:17"
}

const employee3= {
    id: 909985,
    name: "Cipung",
    date:new Date("2026-07-31"),
    checkin: "06:10",
    checkout: "15:28"
}

console.log("employee 1: "+employee1);
console.log("employee 2: "+employee2);
console.log("employee 3: "+employee3);