let btn =document.getElementsByTagName('button')[0]
function handling(e){
    console.log("hello");
    console.log(e.target);   
}
btn.addEventListener('click',handling)

//* event object --> pointer object
btn.addEventListener('click',function(e){
    console.log(e.target.innerText);
    
})
