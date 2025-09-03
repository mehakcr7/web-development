function person(name,age,place){
    this.name =name,
    this.age=age,
    this.place=place,
    this.display= function(){
        console.log("name : "+this.name + " age :" +this.age + ' place : '+this.place);
    }


}

var mehak = new person("mehak",22,"ekm")
var mk = new person("mk",27,"mkm")

mehak.display()
mk.display()
var date =new Date
var date1= date.toLocaleTimeString()
console.log(date1);