// factory function
function createperson(name,age){
    return{
        name:name,
        age:age,
        greet(){
            console.log("Hi i am "+`${name}`);
        }
    }
}

const person1=createperson("Dushyant",27);
person1.greet();


// constructor function
function person(name,age){
    this.name=name,
    this.age=age,
    this.greet=function(){
        console.log("Hi i am ",`${name}`);
        console.log("My age is ",`${age}`);
    }
}


const person2 = new person("Dushyant",27);
person2.greet();