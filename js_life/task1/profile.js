let inputfied = document.getElementById('forms')

//* Adding style for the form
inputfied.style.border = '2px  black'
inputfied.style.width = 'max-content';
inputfied.style.borderStyle = 'double'
inputfied.style.padding = '20px'
inputfied.style.borderRadius = '10px'
inputfied.style.borderColor = 'blue'
inputfied.style.backgroundImage = "url('https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRcYYtZLN_t09wqfs38QjWSk_3F7DK5kdKMT87pOq-cdw&s=10')"
inputfied.style.backgroundSize = 'cover'
inputfied.style.backgroundPosition = 'center'
inputfied.style.backgroundRepeat = 'no-repeat'

inputfied.addEventListener('submit', handlingsubmit)

function handlingsubmit(e) {
    e.preventDefault()
    let name = document.getElementById('name').value
    let email = document.getElementById('email').value
    let phnoe = document.getElementById('number').value
    let age = document.getElementById('age').value

    console.log("Name: ", name);
    console.log("Email: ", email);
    console.log("PhoneNumber: ", phnoe);
    console.log(("age: ", age));



    //* handling the output
    let outputfield = document.getElementById('output');

    //* Applying CSS for output
    outputfield.style.border = '1px solid #d1d5db';
    outputfield.style.width = '390px';
    outputfield.style.minHeight = '250px';
    outputfield.style.padding = '25px';
    outputfield.style.margin = '30px auto';
    outputfield.style.marginTop = '-200px';

    outputfield.style.borderRadius = '15px';
    outputfield.style.backgroundColor = '#ffffff';
    outputfield.style.boxShadow = '0 8px 25px rgba(0, 0, 0, 0.12)';

    outputfield.style.fontFamily = 'Arial, sans-serif';
    outputfield.style.fontSize = '16px';
    outputfield.style.color = '#333333';

    outputfield.style.boxSizing = 'border-box';
    outputfield.style.transition = '0.3s';
    


    outputfield.innerHTML = "Name: " + name + "<br>" +
        "Email: " + email + "<br>" +
        "Phone_Number: " + phnoe + "<br>" + "Age: " + age + "<br>"

    console.log(outputfield.innerHTML);

    let img = document.createElement('img')
    img.setAttribute('src', 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT0k9JMHDNORmmITFd17Z4o0nIGmfN9_68cs84MyeX89w&s=10')
    img.style.width = '100px'
    img.style.height = '100px'
    img.style.borderRadius = '20px'
    img.style.paddingLeft = '250px'
    img.style.paddingBottom = '-500px'
    img.style.borderColor = "2px solid black"
    outputfield.append(img)
    // document.body.append(img)



}


