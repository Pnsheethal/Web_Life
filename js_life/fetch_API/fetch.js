//^ fetch 
//& Handling Fetch  method
//& default method of fetch is "GET"

// let data = fetch('https://api.github.com/users')
// console.log(data);  //* Promise { <pending> }


//& Handling the promise
//& by using traditional way
// let data = fetch('https://api.github.com/users')
// .then((result)=>{
//     return result.json()
// })
// .then((finaldata)=>{
//     console.log(finaldata);
    
// })
// .catch((error)=>{
//     console.log(error);
    
// })


//& handling the fetch by async and await
let data = fetch('https://api.github.com/users')
// .then((result)=>{
//     return result.json()
// }).then((finaldata)=>{
//     console.log(finaldata);
    
// }).catch((error)=>{
//     console.log(error);
    
// })


// async function handling() {
//     try {
//         let result = await data;
//         let data1 = await result.json();
//         console.log(data1);
//     } catch (err) {
//         console.log(err);
//     }
// }
// handling();