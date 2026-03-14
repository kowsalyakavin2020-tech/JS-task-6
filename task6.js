
while (true) {

let ch = prompt(
"--- Smart Calculator ---\n" +
"1.Add\n" +
"2.Subtract\n" +
"3.Multiply\n" +
"4.Divide\n" +
"5.Power\n" +
"6.Square Root\n" +
"7.Modulus\n" +
"8.Exit\n\nChoose:"
);

if (ch == 8) {
alert("Calculator Closed");
break;
}

if (ch == 6) {
let a = Number(prompt("Enter Number"));
let res = Math.sqrt(a);
alert("Result: " + res);
continue;
}

let a = Number(prompt("Enter A"));
let b = Number(prompt("Enter B"));
let res;

switch(Number(ch)) {

case 1:
res = a + b;
break;

case 2:
res = a - b;
break;

case 3:
res = a * b;
break;

case 4:
res = a / b;
break;

case 5:
res = Math.pow(a,b);
break;

case 7:
res = a % b;
break;

default:
alert("Invalid Choice");
continue;
}

alert("Result: " + res);

}