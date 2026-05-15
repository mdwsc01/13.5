let numbers = [];
let tongLe = 0;
let tongChan = 0;

for( let i = 0; i < 15; i++){
    let randomNum = Math.floor(Math.random()*100 ) + 1;
    numbers.push(randomNum);
}
for ( let j = 0; j < numbers.length ; j++){
    let currentNumber = numbers[j];
    if(currentNumber % 2 === 0){
        tongChan += currentNumber;
    } else {
        tongLe += currentNumber;
    }
}

alert("Mảng số ngẫu nhiên là " + numbers.join(", "));
alert("Tổng các số chẵn là "+ tongChan);
alert("Tổng các số lẻ là " + tongLe);