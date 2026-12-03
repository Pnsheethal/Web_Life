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
