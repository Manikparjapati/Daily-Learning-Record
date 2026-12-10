function calculateDiscount(price , discount){
let finalPrice = price - ((price*discount)/100)
return finalPrice;
}

console.log(calculateDiscount(1000, 10));
console.log(calculateDiscount(2000, 25));
console.log(calculateDiscount(500, 0));