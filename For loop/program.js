//Program 1
let j= "Areeba Faisal";
for(i=1; i<= 100; i++){
    console.log(i , j);
}
//Program 2
for(let i=1; i<= 100; i++){
    console.log("Areeba Faisal");
}
//Program 3
let name = "Areeba Faisal ";
let rows = 20;   
let columns = 10; 
for (let i = 0; i < rows; i++) {
    let line = "";
    for (let j = 0; j < columns; j++) {
        line += name + " ";
    }
    console.log(line);
}
//program 4
for(i=1; i<=20; i++){
    console.log(i, "---", i*i);
}
//Program 5
for(j=8; j<=89; j=j+3){
    console.log(j);
}
//Program 6
for(m=100; m>=4; m=m-2){
    console.log(m);
}
//Program 7
let result = "";
for (let i = 0; i < 7; i++) {
    result += "A";
}
for (let i = 0; i < 6; i++) {
    result += "B";
}
for (let i = 0; i < 5; i++) {
    result += "C";
    result += "D";
}
for (let i = 0; i < 8; i++) {
    result += "E";
}
console.log(result);
//Program 8
let h=prompt("Enter your name");
let k=prompt("How many times you want to print your name?");
for(i=1; i<= k; i++){
console.log(i, h);
          }
//Program 9
let count = prompt("How many Fibonacci numbers to print?");
let a = 1, b = 1;
if (count >= 1) console.log(a);
if (count >= 2) console.log(b);
for (let i = 3; i <= count; i++) {
    let next = a + b;
    console.log(next);
    a = b;
    b = next;
}

  









