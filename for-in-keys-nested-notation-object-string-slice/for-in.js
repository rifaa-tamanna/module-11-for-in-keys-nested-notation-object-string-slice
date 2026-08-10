'use strict';

const student = {
    name: 'Rifa Tamanna',
    age: 25,
    favSubject: ['Physics', 'Chemistry', 'Math', "JavaScript"],
    classRoll: 8,
}

// console.log(student);

// for (const key in student) {
//     console.log(key)
//     const value = student[key];
//     console.log(key, value);
// }

for (const key in student) {
    // console.log(key);
    const value = student[key];
    console.log(key, value);
}