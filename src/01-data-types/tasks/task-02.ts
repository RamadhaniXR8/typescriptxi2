/**
 * An e-commerce platform is preparing a flash sale event. Before the discount calculation begins, 
 * the system temporarily stores several pieces of information as individual variables.
 * A customer wants to purchase a Mechanical Keyboard RGB with the product code KBR-001. 
 * The original price of the product is 850000 rupiahs, 
 * and the flash sale offers a 25% discount. The customer plans to buy 2 keyboards. 
 * Because the customer is a premium member, they are eligible for free shipping. 
 * The current stock available in the warehouse is 18 units.
 * 
 * Task:
 * 1. Identify every value that should become a variable.
 * 2. Choose an appropriate variable name for each value.. 
 * 3. Determine the correct data type.
 * 4. Declare all variables in TypeScript.
 * 5. Display the product data using console.log.
 */

// Step 1: Identify every value that should become a variable.
// -harga asli produk
// -diskon
// -rank
// -jumlah stok
// -nama produk
// -id produk

// Step 2: Choose an appropriate variable name for each value.
// -harga asli produk= harga_asli
// -diskon= diskon
// -rank= rank
// -jumlah stok= stok
// -nama produk= nama_produk
// -id produk= id_produk

// Step 3: Determine the correct data type.
// -harga_asli= number
// -diskon= number
// -rank= boolean
// -stok= number
// -nama_produk= String
// -id_produk= String

// Step 4: Declare all variables in TypeScript.
let harga_asli: number= 850.000;
let diskon: number= 25/100;
let rank: boolean= true;
if (rank){
    console.log("Free Ongkir")
};
let stok: number= 18;
let nama_produk:String=  "Keyboard Mekanik RGB";
let id_produk: String= "KBR-001";

// STep 5: Display the product data using console.log.
console.log("nama prosuk: "+nama_produk);
console.log("id prosuk: "+id_produk);
console.log("stok: "+stok);
console.log("harga asli: "+harga_asli);
console.log("diskon: "+diskon);
console.log("Premium: "+rank);