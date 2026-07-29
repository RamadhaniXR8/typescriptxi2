/**
 * An online marketplace sells thousands of products every day. 
 * To display complete product information, the system stores a product code, product name, selling price, 
 * stock quantity, product weight, average customer rating, and whether the product is currently discounted.
 * 
 * Task:
 * 1. Define a proper type for the product information.
 * 2. Implement a type that you defined on 3 products data.
 * 
 * display the product data using console.log.
 */


let kode: number;
let name: string;
let harga: number;
let stok: number;
let berat: number;
let rank: number;
let diskon: boolean;

const produk1= {
    kode: 9988,
    name: "Beras",
    harga: 16000,
    stok: 22,
    berat: 1,
    rank: 2,
    diskon:false
}

const produk2= {
    kode: 5534,
    name: "Madu",
    harga: 25000,
    stok: 56,
    berat: 14,
    rank: 1,
    diskon:false
}

const produk3= {
    kode: 9812,
    name: "Sepatu",
    harga: 160000,
    stok: 113,
    berat: 1/4,
    rank: 3,
    diskon:true
}

console.log("prosuk 1: "+produk1);
console.log("produk 2: "+produk2);
console.log("produk 3: "+produk3);