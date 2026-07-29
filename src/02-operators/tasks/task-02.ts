/**
 * A student can participate in the graduation ceremony only if all of the following conditions are met:
 * - Final score is at least 75
 * - Attendance is at least 90%
 * - All tuition fees have been paid
 * 
 * Today, the administration receives the following student information.
| Information  | Value |
| ------------ | ----- |
| Final Score  | 82    |
| Attendance   | 94    |
| Tuition Paid | Yes   |

 * Task: Store and display the result in a variable named "isEligible"

 */

let score: number
let Attendance: number
let Paid: boolean
score=82
Attendance=94
Paid= true
const isEligible=
    score>=75&&
    Attendance>=90&&
    Paid===true;

    if (isEligible) {
        console.log("Lulus")
    }
    else{
        console.log("tidak lulus")
    }

