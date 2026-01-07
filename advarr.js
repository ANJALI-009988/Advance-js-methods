// map() – transforms each element (returns new array)

// example 1: double numbers

let num =[1,2,3,4,5]
let doubled =num.map(nums => nums*2);
console.log(doubled);


// example2: get lengths of strings

let names =["Anjali","Ruchika","Tanaya"];
let lengths = names.map(name =>name.length)
console.log(lengths);


// ----filter() – selects elements based on condition 
// Example 1: Even numbers

let numbers = [1,2,3,4,5,88,44,33,55,66]
let evennums =numbers.filter(even =>even%2 === 0);
console.log(evennums);

// Example 2: Price greater than 100

let prices =[50,44,22,99,200,300,150,2,500,800,3]
let expensive = prices.map((price) => {
    if(price >100){
        return price;
    }
})
console.log(expensive);


// find() – returns first matching element ----return a single element

// Example 1: Find first number greater than 50

let nums =[50,44,22,99,200,300,150,2,500,800,3]
let greaternam =nums.find((price) => {
    if(price >50){
        return price;
    }
})
console.log(greaternam);

// Example 2: Find user by name
let users = [
  { name: "Anjali", age: 24 },
  { name: "Ravi", age: 25 },
  {name:"Ansh",age:23}
];

let user = users.find(u => u.name === "Ravi");
console.log(user);
 

// reduce()-

// examplw 1 -Find maximum value

let nums1 = [10, 45, 2, 99];

let max = nums1.reduce((acc, curr) => {
  return curr > acc ? curr : acc;
});

console.log(max); 


// example 2-
let cart = [100, 200, 50];

let total = cart.reduce((sum, price) => sum + price, 0);
console.log(total); 

// Sum of numbers
let nos = [1,2,3,4,5,66,22]
let sum = nos.reduce((acc,curr)=>{
    return acc+curr 
},0)

console.log(sum)


