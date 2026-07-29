/**
 * An online learning platform allows students to register for programming courses. 
 * Every registration stores information about both the student and the selected course. 
 * Student information includes student ID, full name, and grade level. 
 * Course information includes the course ID, course title, instructor name, 
 * and total learning hours. Finally, the registration also records the registration date and whether the payment has been completed.
 * 
 * Task:
 * 1. Define a proper type for the registration information.
 * 2. Implement a type that you defined on 3 registration data.
 * 
 * display the registration data using console.log.
 */

// siswa
let id_siswa: string;
let nama: string;
let kelas: number;
// cours
let id_cours: string;
let name_cours: string;
let instructor: string;
let time: string;
// registration
let date: Date;
let pay: boolean;


const registration= {
    student: {
    id_siswa: "009942343",
    nama: "Haidar",
    kelas:"11",
    },

    cours: {
    id_cours: "0011",
    name_cours: "MATICS",
    instructor: "Hisyam",
    time: "4h"
    },

    date: new Date("2026-07-32"),
    pay: true
    }
