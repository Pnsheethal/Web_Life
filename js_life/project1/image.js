// let btn =document.getElementsByTagName('button')[0]
// function handling(e){
//     console.log("hello");
//     console.log(e.target);   
// }
// btn.addEventListener('click',handling)

// //* event object --> pointer object
// btn.addEventListener('click',function(e){
//     console.log(e.target.innerText);
    
// })


let inputfield = document.getElementById('input')
inputfield.addEventListener('change',handlingInput)
let inputValue = ' '
function handlingInput(e){
    inputValue = e.target.value    
}

let btn = document.getElementsByTagName('button')[0]
btn.addEventListener('click',handlingclick)
function handlingclick(e){
    e.preventDefault()
    console.log(inputValue);


    //* creating new image element

    let img =document.createElement('img')
    img.setAttribute('src',inputValue)
    img.setAttribute('alt','flower image')
    
    
    //* styling the image
    img.style.width ='100px'
    img.style.height ='100px'
    img.style.borderRadius='50%'

    console.log('hi');
    
    document.body.append(img)
}