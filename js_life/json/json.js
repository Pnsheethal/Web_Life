 //& methods

 //* JSON.stringify() :- convert the js object to json data

 let userinfo ={
    name:"ramu",
    last_name:'raju',
    height:189,
    age:29,
    flag:false
 }

 let jsondata = JSON.stringify(userinfo)
 console.log(jsondata);   //* output will be in json format not in object or js formsts
 console.log(typeof jsondata);  //* type is string

console.log(jsondata.last_name);  //* undefined


//* JSON.parse()-- convert thejson into js object

let convertdata = JSON.parse(jsondata)
console.log(convertdata);
console.log(typeof jsondata);


 
 