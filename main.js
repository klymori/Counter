let box = document.getElementById("box");

let students = [
  {
    name: "Ahmet",
    age: 18,
    id: 1,
  },
  {
    name: "Aktan",
    age: 16,
    id: 2,
  },
  {
    name: "Azimbek",
    age: 19,
    id: 3,
  },
  {
    name: "Kutman",
    age: 14,
    id: 4,
  },
];
box.innerHTML = students.map((student) => {
  return `
    <h1>${student.name}</h1>
    <p>${student.age}</p>
    <span>${student.id}</span>
    `;
});

// _______________________________________
let number = [1, 4, 5, 10];
let bayastan = number.map((item) => item * 2);
console.log(bayastan);

let square = document.getElementById('square')

let nums = [1, 2, 3, 4, 7];
let abdu = nums.map((item) => item ** 2);
console.log(abdu);

square.innerHTML = nums.map((num) => {
  return `
    <span>${num ** 2}</span>
    `;
});

let boys = ['Aktan', 'Abdu', 'Bayastan']
let boxes = document.getElementById('boys')
boxes.innerHTML = boys.map((name) => {
    return`
    <h1>${name}</h1>
    `
})

let admin = {
    name: 'Tilek',
    age: 16
}
admin.name = 'Salman'
admin['age'] = 18

// let user = []
// let car = new Object()

    // start //check //step
for(let i = 0; i <= 10; i++){
    console.log()
}
for(let i = 0; i < 10; i++){
    for(let j = 0; j <= 5;j++){
        console.log("i = ", i, "j = ", j)
    }
}

let array = []
for(let i = 1;i <= 20; i++){
    array.push(i)
}
console.log(array)

let text = document.getElementById('text')
text.textContent = "<h2>Hello, Adilet!</h2>"
text.innerHTML = "<h2>Hello, Adilet!</h2>"

let increment = document.getElementById('increment')
let count = document.getElementById('count')
let decrement = document.getElementById('decrement')

let timer = 0
function plus() {
  timer++
  //@ts-ignore
  count.innerHTML = timer
}
increment.onclick = plus
function minus() {
  if(timer > 0){
    timer--
  }
  count.innerHTML = timer
}
decrement.onclick = minus
let multiply = document.getElementById('multiply')
let span = document.getElementById('result')
multiply.onclick = function() {
    let number = + prompt("Введите число:")
    let result = timer * number
    span.innerHTML = "Результат: " + result
    return result
}