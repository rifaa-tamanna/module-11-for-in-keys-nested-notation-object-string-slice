"use strict";

const name = 'My name is SpaceX Tesla Musk Elon Rifa Nahid';

console.log(name.slice(2, 9));
console.log(name.slice(3, 5));
console.log(name.slice(3, -10));



// Concat

const myName = 'Rifa';
const myFatherName = 'Azizur';
const myMotherName = 'Mohosena';
const myBrotherName = 'Galib';

console.log(myName + ' ' + myFatherName + ' ' + myMotherName + ' ' + myBrotherName);
console.log(myName.concat(' ', myFatherName, ' ', myMotherName, ' ', myBrotherName));



// Split

const companiesString = 'Tesla Neuralink Twitter SpaceX Paypal SolarCity';
const company = companiesString.split('a');
console.log(company);

const againString = company.join(' ');
console.log(againString);
