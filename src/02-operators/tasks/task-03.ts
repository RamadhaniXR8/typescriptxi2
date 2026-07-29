/**
 * A company pays employees based on their monthly salary and overtime hours.
 * Employee Information:
 * | Information    | Value   |
 * | -------------- | ------- |
 * | Employee Name  | Dimas   |
 * | Basic Salary   | 5000000 |
 * | Overtime Hours | 12      |
 * | Overtime Rate  | 50000   |
 *
 * 
 * The company has the following policy:
 * Employees who work more than 10 overtime hours receive an additional Rp300,000 performance bonus.
 * Otherwise, no bonus is given.
 * You need to calculatea and display:
 * - Overtime pay
 * - Bonus
 * - Final salary
 */

let name: String
let pokok: number
let jam: number
let tarif: number
let gaji: number
let upah: number
let bonus: number

name= "Dimas"
pokok= 5000000
jam= 12
tarif=50000
bonus=300000
upah=jam*tarif

console.log("Nama: "+ name)
console.log("Upah Lembur: "+ upah)
if (jam>=10) {
    gaji= pokok+upah+bonus
    console.log("Mendapat Bonus 300000")
    console.log("gaji akhir: "+gaji)
}
else {
    gaji=pokok+upah
    console.log("gaji akhir: "+gaji)
}


