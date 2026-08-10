'use strict';

// object create
// const person = {
//     name: 'Rifa Tamanna',
//     age: 25,
//     profession: 'student',
//     isSingle: true,
// }


// DOT NoTATION
// console.log(person.age);
// console.log(person.name);
// console.log(person.profession);
// console.log(person.isSingle);



// new value create
// person.name = 'Nahid Rifa';
// person.age = 26;
// person.profession = 'job holder';
// person.isSingle = false;

// console.log(person);
// console.log(person.name);



// BRACKET NOTATION
const person = {
    name: 'Rifa Tamanna',
    age: 25,
    grade: 'A+',
    profession: 'student',
    isIPhoneUser: false,
    isSingle: true,
    isTall: false,
    hasCar: true,
    'home address': 'New Khali',
    "parents: Mother Name": 'Mohosena',
    "parents: Father Name": 'Azizur Rahman',
}

// console.log(person.hasCar);
// person.hasCar = false;
// console.log(person.hasCar);

console.log(person['isSingle']);
console.log(person['grade']);
console.log(person['profession']);
console.log(person["home address"]);
console.log(person['parents: Father Name']);
console.log(person['parents: Mother Name']);

person['parents: Father Name'] = 'Azizur',
console.log(person['parents: Father Name']);
