//* without uasing the spread and rest by using the reference we can pass the values in array but it will modify the both 
//* original and copied array for that purpose we use the spread and rest 

//* without using the spread and rest by usif=ng the reference 
// let array =['rani','raju','ramu','somu']
// let coppiedarray = array
// console.log("Before adding");
// console.log(coppiedarray);
// console.log(array);
//*  Before adding
// [ 'rani', 'raju', 'ramu', 'somu' ]
// [ 'rani', 'raju', 'ramu', 'somu' ]

// coppiedarray.push("sheethal")

// console.log("after adding");
// console.log(coppiedarray);
// console.log(array);
//* after adding
// [ 'rani', 'raju', 'ramu', 'somu', 'sheethal' ]
// [ 'rani', 'raju', 'ramu', 'somu', 'sheethal' ]

//* spread and rest
// let array =['rani','raju','ramu','somu']
// let coppiedarray =[...array]

// coppiedarray.push("Sheethal")
// console.log(coppiedarray);  //^ [ 'rani', 'raju', 'ramu', 'somu', 'Sheethal' ]
// console.log(array); //^ [ 'rani', 'raju', 'ramu', 'somu' ]


// let arr=[1,2,3,4,5]
// console.log(...arr); //^ 1 2 3 4 5


//* Use-cases

//* copied array
//* Combine multiple array

// let arr1=["rani","somu"]
// let arr2 =["sheethal","raja"]
// let combinearray =[...arr1,...arr2]
// console.log(combinearray);  //^ [ 'rani', 'somu', 'sheethal', 'raja' ]


//* updating the array
// let array=["java","script"]
// let newupdate =[...array,"flage"]
// console.log(newupdate); //^ [ 'java', 'script', 'flage' ]

// console.log(...array,"python");  //^ java script python

//* min and max
// let array1 =[1,2,3,4,5]
// console.log(Math.min(...array1));  //^ 1

//* spread with using the objects
// let Info={
//     name:"somu",
//     age:20
// }

// let Info1={
//     name:"rani",
//     age:50
// }

// let newObj = {...Info,...Info1}
// console.log(newObj);

//* spread in function insted of using the index we can go with spread

// function addition(a,b,c,d,e){
//     let result= a+b+c+d+e
//     console.log(result);
// }
// let marks=[20,50,35,90,67]

//* by using the index alsowe can calculate the marks
// addition(marks[0],marks[1],marks[2],marks[3],marks[4])  //^ 262
//* using the spread 
// addition(...marks) //^ 262 here it will take the inducival value  from the function 


//* by using the string
// let str = "javascript"
// console.log([...str]);
// [
//   'j', 'a', 'v', 'a',
//   's', 'c', 'r', 'i',
//   'p', 't'
// ]



//& rest

// function addition(name,last_name,...marks){

    // let result=a+b+c+d 
    // console.log(result);
    
//     console.log(name);
//     console.log(last_name);
//     console.log(marks);
// }

// addition("sheethal","PN",80,90,70)

// let marks=[20,30,40,50]
// addition(...marks)
// addition(10,20)
// addition(1,2,3,4)

//* destructuring 
// let array=[1,2,3,4,5,608493,3924,99]
// let [num1,num2,num3,...others]=array
// console.log(...others);  //^ 4 5 608493 3924 99



//* using object
let student = {
    name: "Sheethal",
    age: 22,
    course: "CSE",
};

let {name, age, ...others} = student;
console.log(name);
console.log(age);
console.log(...others);