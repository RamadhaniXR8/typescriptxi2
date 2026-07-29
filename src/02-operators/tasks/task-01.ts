/**
 * The school cafeteria sells lunch packages to students. Today, Raka purchased 3 fried rice meals, each costing Rp18,000, and 2 bottles of mineral water, each costing Rp5,000. Because he is a member of the student council, he received a Rp10,000 discount.
 * The cashier wants to calculate:
 *  - Total price of fried rice
 *  - Total price of drinks
 *  - Total price before discount
 *  - Final amount to be paid
 *
 * Task:
 * 1. Use operators to calculate:
 *  - Total food price
 *  - Total drink price
 *  - Grand total
 *  - Final payment
 * 2. Display the calculation results.
 */

import { truncate } from "node:fs"

let nasgor: number
let air: number
let osis: boolean= true
nasgor=18000,
air=5000
let total_nasgor=3 * nasgor
let total_air=2 * air
let total=total_nasgor + total_air
let diskon= 10000
let final=total-diskon

console.log("bayar: "+final);
