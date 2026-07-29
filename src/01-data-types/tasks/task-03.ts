/**
 * SMK Telkom Malang is developing a new Student Information System. 
 * Before students can use the system, the administrator must record each student's basic information. 
 * Every student has a unique student ID, a full name, an age, and a status indicating whether they are currently an active student.
 * 
 * Task:
 * 1. Define a proper type for the student information.
 * 2. Implement a type that you defined on 3 students data.
 * 
 * display the student data using console.log.
 */


let id:string;
let name: string;
let age: number;
let active: boolean;


const siswa1= {
    id:"TLK001",
    name:"Arjuna Susila",
    age:16,
    active: false
}

const siswa2= {
    id:"TLK002",
    name:"Azka Azzam",
    age:17,
    active: true
}

const siswa3= {
    id:"TLK003",
    name:"Atta Khoirun",
    age:16,
    active: true
}

console.log("siswa 1: "+siswa1);
console.log("siswa 2: "+siswa2);
console.log("siswa 3: "+siswa3);