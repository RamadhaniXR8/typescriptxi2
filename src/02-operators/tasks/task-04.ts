/**
 * An online store is processing a customer's shopping cart.
 * The customer purchased:
 * 
 * | Product             |  Price | Quantity |
 * | ------------------- | -----: | -------: |
 * | Mechanical Keyboard | 850000 |        1 |
 * | Wireless Mouse      | 275000 |        2 |
 * | Mouse Pad           | 120000 |        1 |
 * 
 * Business Rules:
 * - Customers receive 10% discount if the total purchase exceeds Rp1,000,000.
 * - Only Premium members receive free shipping.
 * - Every purchased product increases the total item counter.
 * 
 * Additional Information: Current customer is Premium member.
 * 
 * Task:
 *  - Calculate subtotal.
 *  - Count the total purchased items using an increment operator.
 *  - Determine whether a discount should be applied.
 *  - Calculate the final payment.

 */
interface peralatan{
    harga : number;
    jumlah : number;
}

const keyboard:peralatan={
    harga : 850000,
    jumlah : 1
}
const jumlah_keyboard= keyboard.harga*keyboard.jumlah
console.log("Jumlah Harga Keyboard: "+jumlah_keyboard);

const mouse:peralatan={
    harga : 278000,
    jumlah : 2
}
const jumlah_mouse= mouse.harga*mouse.jumlah
console.log("Jumlah Harga Mouse: "+jumlah_mouse)

const alas:peralatan={
    harga : 120000,
    jumlah : 1
}

const jumlah_alas= alas.harga*alas.jumlah
console.log("Jumlah Harga Alas Mouse: "+jumlah_alas)

const Total=jumlah_keyboard+jumlah_mouse+jumlah_alas
console.log("Total: " +Total)
let potongan=Total*10/100

let Total_Bayar:number;
let vvip: boolean=true;

const Diskon=
vvip===true

if(Diskon){
    console.log("Diskon: 10%")
    Total_Bayar=Total-potongan;
    console.log("Bayar: "+Total_Bayar)
}
else{
    Total_Bayar=Total
    console.log("Bayar: "+Total_Bayar)
}