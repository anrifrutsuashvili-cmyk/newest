const button = document.querySelector("button");

button.addEventListener("click", () => {
  button.style.backgroundColor = "green";
  button.style.family = "red";
  button.style.padding = "20px";
  button.style.border = "10px double purple";
  button.style.color = "pink";
});
let btn = document.querySelector(".x15");
const p1 = document.querySelector("p");

let num1 = 1;

btn.addEventListener("click", () => {
  num1 = num1 * 15;
  console.log = num1;
  p1.textContent = num1;
});

let btn2 = document.querySelector(".name");
let p2 = document.querySelector(".pop");

let num2 = 22;

btn2.addEventListener("click", () => {
  num2 = num2 + 7;
  p2.textContent = num2;
});

function num10() {
  console.log("გამარჯობა");
  console.log("მაგარია");
}
num10();
num10();

function showName(name) {
  console.log("სახელი არის:", name);
  console.log("Anri");
  console.log("nika");
}

showName("anri");
showName("nika");

function showNumbers() {
  console.log(1);
  console.log(2);
  console.log(3);
}
showNumbers();

function testFunc() {
  const num15 = 20;
  const num26 = 50;
  console.log(num15);
  console.log(num26);
  console.log(num15 + num26);
  console.log(num26 - num15);
  console.log(num26 * num15);
  console.log(num26 / num15);
  console.log(num15 % 5);
  console.log(num26 % 4);
}
testFunc();
function func1(num20, num30) {
  console.log(num20 + num30);
  console.log(num20 - num30);
  console.log(num20 * num30);
  console.log(num20 / num30);
}
func1(10, 20);
func1(20, 4);
func1(2, 1);

function numbers2(num40, num35) {
  console.log(num40);
  console.log(num35);
  console.log(num40 + num35);
  console.log(num40 - num35);
  console.log(num40 * num35);
}
numbers2(20, 45);
numbers2(37, 66);
