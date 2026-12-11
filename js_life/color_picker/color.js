
//* targeting input
let section = document.getElementById('sec');
let input = document.getElementsByTagName('input')[0];
let Applybtn = document.getElementById('btn2');
let random=document.getElementById('btn1')

//* Handling Event on button

Applybtn.addEventListener('click', function(e) {
    e.preventDefault();
    let value = input.value;
    value = value === "white" ? "green":value;
    section.style.backgroundColor = value;
    input.value = " ";

});


//* Random Color using RGB
random.addEventListener('click', function(e) {
    e.preventDefault();
    let r = Math.floor(Math.random() * 256);
    let g = Math.floor(Math.random() * 256);
    let b = Math.floor(Math.random() * 256);
    let randomcolor = `rgb(${r}, ${g}, ${b})`;
   section.style.backgroundColor = randomcolor;

});
