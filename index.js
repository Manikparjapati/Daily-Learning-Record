function findGreater(a , b){
if(a > b){
    return(`${a} is greater`);
}
else if (b > a){
    return(`${b} is greater`);
}
else{
    return(`${a} and ${b} is equal`);
}
}

console.log(findGreater(15, 10));
console.log(findGreater(5 , 20));
console.log(findGreater(8 , 8));