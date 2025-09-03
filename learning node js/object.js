var person = {
  name: "mehak",
  age: 57,
  place: "ekm",
  display: function () {
    console.log(this.name); //should use this otherwise cant read value of name
  },
};
person.age = 10;
for (x in person) {
  console.log(person[x]);
}
console.log(person.display());
