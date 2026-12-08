//* 1 .generate a otp
//* 2. create a dice
//* 3. compare two dates and get which one is earlrier
//* 4. calculate the difference between 2 dates in days
//* 5. extract the random array elements


//^ generate the otp
// let min=10000
// let max=90000
// console.log(Math.floor(Math.random()*(max-min+1))+min);


//^ create a dice

// let min=1
// let max=6
// console.log(Math.floor(Math.random()*(max-min+1))+min);


//^ 3. compare two dates and get which one is earlrier
// let date1 = new Date("2026-12-03")
// let date2 =  new Date("2026-12-10")
// if (date1<date2){
//     console.log("Date1 is earlier",date1);
    
// }else{
//     console.log("Date2 is earlier",date2);
    
// }


//^ 4. calculate the difference between 2 dates in days
// let date1 = new Date("2026-11-03")
// let date2 = new Date("2026-11-15")
// let diff=Math.abs(date2.getTime()-date1.getTime())
// let days = diff / (1000 * 60 * 60 * 24);
// console.log(days);


//* 5. extract the random array elements
// let arr =[10,20,30,40,50,90]
// let random=Math.floor(Math.random()*arr.length)
// console.log(arr[random]);


// const cart = [
//     { id: 1, name: "Laptop", price: 50000, quantity: 1 },
//     { id: 2, name: "Mouse", price: 500, quantity: 2 },
//     { id: 3, name: "Keyboard", price: 1500, quantity: 1 }
// ];
//* calculate the total sum
// let total=cart.reduce((sum,product)=>{
//     return sum+(product.price*product.quantity)
// },0)
// console.log(total);

//* find the products whose price is greater than 1000
// let Products =cart.filter(products=>products.price>1000)
// console.log(Products);

//* create a new array containg only product names
// let productnames = cart.map(product=>product.name)
// console.log(productnames);

//* find the product with id 2
// let productid = cart.filter(product=>product.id==2)
// console.log(productid);

//* increase the quantity of product without chanoing of the original array
// let updatecart = cart.map(product => {
//     if (product.id === 1) {
//         return { ...product, quantity: product.quantity +1}
          
//     }
//     return product
// })

// console.log(updatecart);
// console.log(cart);


const students = [
    { name: "Aadi", marks: 85 },
    { name: "Rahul", marks: 75 },
    { name: "Sneha", marks: 92 },
    { name: "Priya", marks: 78 },
    { name: "Kiran", marks: 65 }
];
//* 1. Filter students who passed (marks >= 35).
// let passed_student = students.filter(pass=>pass.marks>=75)
// console.log(passed_student);

//* 2. Find the student who scored the highest marks.
// let highestStudent = students.reduce((highest, student) => {
//     return student.marks > highest.marks ? student : highest;
// });
// console.log(highestStudent);


//* 3. Calculate the average marks.
// let average = students.reduce((sum, student) => {
//     return sum + student.marks;
// }, 0) / students.length;

// console.log("Average Marks:", average);

//* 4. Create a new array containing only student names
// let update_nmaes = students.map(update=>update.name)
// console.log(update_nmaes);


//* 5. Sort students based on marks in descending order without modifying the original array.
let newarray = [...students].sort((a,b)=>b.marks-a.marks)
console.log(newarray);
console.log(students);

