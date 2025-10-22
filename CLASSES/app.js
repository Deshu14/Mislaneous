class person{
    constructor(name,age){
        this.name=name;
        this.age=age;
    }
    talk(){
        console.log(`hi,my name is ${this.name}`)
    }
}

let a=new person("devanshu",20)
let b=new person("sejal",19)
console.log(a)
