
//* BOM methods

//^ 1.window.alert()
// window.alert("Loged successfully")
// alert("Loged successfully")

//^ 2.window.confirm() it give in boolean values (true or false)
// let userinput = window.confirm("Are yiu sure")
// console.log(userinput);


//^ window.prompt  if we give the cancle it will give output as null
// let data = prompt('enter your age')
// console.log(data);



//^ window.open() it will open the window in new window
// function handlingClick(){
//     window.open('http://www.google.com','_blank',
//         "width:400px",'height:500px'
//     )
// }

//^ window.close() it will close the window
// function handlingClick(){
//     window.open('http://www.google.com','_blank',
//         "width:400px",'height:500px'
//     )

//     window.close()
// }


//^ task  calculate the percentage

// let userinput =Number(window.prompt('enter the maths marks'))
// let userinput1 =Number(window.prompt('enter the science marks'))
// let data = userinput+userinput1
// console.log("totatl marks",data);
// let percentage=(data/200)*100
// console.log("percentage of the student is",percentage+"%");


//^ location Object
// console.log(location.href);
// console.log(location.pathname);
// console.log(location.host);
// console.log(location.hostname);
// console.log(location.port);


//^ assign and reload
// location.assign('https://www.google.com')

// function handlingreload(){
//     location.reload()
// }



//^ history object
// function handleclick() {
//     window.history.forward();
//     // history.go(1);
// }

// function handleclick() {
//     window.location.href = "./BOM1.html";
// }


//^ Storage 
//! local storgae
let email='somu@gmail.com'
let password='1swerc343'

// localStorage.setItem(email,password)  //*  creating or setting the items
let gettingdatafrombrowser=localStorage.getItem(email)
console.log(gettingdatafrombrowser);





