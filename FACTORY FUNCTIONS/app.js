function personMaker(name,age){
    const person={
        name:name,
        age:age,
        talk(){
            console.log(`hi, my name is ${this.name}`)
        },
    };
    return person;
}

let a=personMaker("devanshu",20)
console.log(a)
console.log(a.talk())
