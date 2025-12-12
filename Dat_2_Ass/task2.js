//10tasks:this and binding
//task1
const person={
    name:"Suyash",
    sayName(){
        console.log("My name is"+ this.name);
    }
};
person.sayName();

//task2
const say=person.sayName;
say();

//task3
const sayBound=person.sayName.bind(person);
sayBound();

//task4
function greet(){
    console.log("Hello"+ this.name);
}
const person1={name:"Ronaldo"};
const person2={name:"Messi"};
const greetRonaldo=greet.bind(person1);
const greetMessi=greet.bind(person2);
greetRonaldo();
greetMessi();

///task5


//task6
"use strict";
function testStrict(){
    console.log(this);
}
testStrict();


//task7
const obj={
    value:100,

    normalFn:function(){
        console.log("normalFn this:",this);
    },
    arrowFn:()=>{
        console.log("arrowFn this:",this);
    }
};
obj.normalFn();
obj.arrowFn();

//task8
const outer={
    name:"Outer",
    inner:{
        name:"inner",
        showThis(){
            console.log(this.name);
        }
    }
};
outer.inner.showThis();


//task9
const animal={
    speak(){
        console.log("I am a"+ this.type);
    }
};
const dog={type:"dog"};
animal.speak.call(dog);



//task10
function introduce(age,country){
    console.log(`I am a ${this.type},age ${age},from ${country}`);
}
const cat={type:"cat"};
introduce.apply(cat,[3,"USA"]);

