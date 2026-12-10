let inputfied = document.getElementById('input')
inputfied.addEventListener('change',handlingInput)
let inputValue =' '
function handlingInput(e){
    inputValue=e.target.value
}

let btn=document.getElementsByTagName('button')[0]
btn.addEventListener('click',handlingclick)
function handlingclick(e){
    e.preventDefault()
    console.log(inputValue);
    
}