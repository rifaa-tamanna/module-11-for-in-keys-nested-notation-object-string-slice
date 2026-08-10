'use strict';

const college = {
    name: 'Degree College',
    students: 200,
    department: 'Humanities',
    events: ['21 Feb', 'Independence Day', 'Victory Day'],
    address: 'Baily Road',
    isPicnic: true,
    teacher: {
        teacherCount: 20,
        teacherLeaderName: 'Mojammel',
        teacherHead: 'Ataur Rahman',
        principal: {
            name: 'Ragov Molla',
            yearsOfExperience: 25,
            subject: 'English',
            isGood: true,
        }
    }
}

// console.log(college.teacher);
// console.log(college.teacher.principal['yearsOfExperience']);
console.log(college.teacher.teacherHead);

// changed Value
college.teacher.teacherHead = 'Galibur Rahman',
console.log(college.teacher.teacherHead);

// Delete Value 
delete college.teacher.principal.isGood
console.log(college.teacher.principal);

console.log(college.events);
college.events[2] = 'Eid ul Adha',
console.log(college.events);


console.log(Object.keys(college));
console.log(Object.values(college));
console.log(Object.entries(college));
