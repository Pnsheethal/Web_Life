//* 1 .generate a otp
//* 2. create a dice
//* 3. compare two dates and get which one is earlrier
//* 4. calculate the difference between 2 dates in days
//* 5. extract the random array elements


//^ generate the otp
let min=1000
let max=10000
console.log(Math.floor(Math.random()*(max-min+1))+min);


//^ create a dice

// let min=1
// let max=6
// console.log(Math.floor(Math.random()*(max-min+1))+min);


//^ 3. compare two dates and get which one is earlrier
let date1 = new Date("2026-10-02")
let date2 = new Date("2026-04-03")

console.log(new Date(Math.min(date1,date2)));
 if (date1 < date2) {
     console.log("date1 is earlier");
 } else {
     console.log("date2 is earlier");
 }


//^ 4. calculate the difference between 2 dates in days
// let date1 = new Date("")

//* 5. extract the random array elements
let arr=[1,2,3,4,5,6]
let randomIndex = Math.floor(Math.random() * arr.length)
console.log("Random element:", arr[randomIndex]);


