//Task1

const firstname="Suyash";
const lastname="Khadgi";
console.log(`Name: ${firstname} ${lastnamename}`);

//task2
function task2(){
    let first="Heyy";
    const second="Hii";
}
//console.log(fitst);
console.log(second);



//task3
const greet=(name)=>`Hello i am ${Suyash}`;
console.log(greet("Suyash"));


//task4

const multiply=(a,b)=>a*b;
console.log(multiply(3,4));


//Task 5
const person = {
    name: "Suyash",
    age: 55,
    country: "England"
  };
  
  const {name, country} = person;
  console.log(name);
  console.log(country);
  
  //Task 6
  const nums = [10, 20, 30, 40];
  const [first, second] = nums;
  console.log(first);
  console.log(second);

  //task7
  function sayHello(name="Guest") {
    console.log(`You are ${name}`);
  }
  
  sayHello();
  sayHello("Suyash");

  //task8
  const sumAll = (...numbers)=> numbers.reduce((a,b)=> a+b);
console.log(sumAll(1,2,3,4));

//task9
const arr1 = [1, 2, 3];
const arr2 = [...arr1, 4, 5];
console.log(arr2);

//task10

const obj1 = {
    a: 1,
    b: 2
  };
  
  const obj2 = {
    c: 3,
    d: 4
  };
  
  const obj3 = {
    ...obj1,
    ...obj2
  };
  console.log(obj3);
  
  const {a, d} = obj3;
  console.log(a);
  console.log(d);