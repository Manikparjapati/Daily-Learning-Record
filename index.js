function checkEvenOdd(num){
if(num % 2 === 0){
    return(`${num} is even`);
}
else{
    return(`${num} is odd`);
}
}

console.log(checkEvenOdd(7));
console.log(checkEvenOdd(10));