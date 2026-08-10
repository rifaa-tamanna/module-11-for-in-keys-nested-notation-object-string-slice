'use strict'


const person = {
    name: 'Rifa Tamanna',
    age: 25,
    profession: 'student',
    isSingle: true,
    isIPhoneUser: false,
}

console.log(person);
console.log(person.name);
console.log(person['isSingle']);


// Keys ber kora syntax
// console.log(Object.keys(person));
// console.log(Object.keys(person));
console.log(Object.keys(person));


// values ber kora syntax
// console.log(Object.values(person));
// console.log(Object.values(person));
console.log(Object.values(person));


// Delete syntax
delete person.isSingle;
delete person['name'];

console.log(person);