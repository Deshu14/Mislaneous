class person{
    constructor(name,age){
        console.log("person class const")
        this.name=name;
        this.age=age;
    }
    talk(){
        console.log(`hi,my name is ${this.name}`)
    }
}

class stud extends person{
    constructor(name,age){
        console.log("stud class const")
        super(name,age); //parent class const is called
        this.age=age;
    }   
}

class teacher extends person{
    constructor(name,age){
        this.name=name;
        this.age=age;
    } 
}

let a=new stud("devanshu",20)
console.log(a)
console.log(a.talk())