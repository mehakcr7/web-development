class Sample{

    sampleHello(){

        console.log("Sample class");
    }
}

class Hello extends Sample{
    constructor(num1,num2){
        super()    // for calling base class
        this.num1=num1
        this.num2=num2
    }
    hello(){
        console.log("sum : " +(this.num1 +this.num2))
    }
}
let hey =new Hello("10",20) //1020
let hey12 =new Hello(10,20) //30
hey.hello()
hey12.hello()

hey.sampleHello()