//* to access the html documnet
// console.log(document);


//* DOM manuplication
//~ 1 Selecting  HTML elements
    //^ i) getElementById()
    //  let heading = document.getElementById('head')
    //  console.log(heading);

    //^ ii) getElementsByClassName()
    // let heading =document.getElementsByClassName('head')
    // console.log(heading);
    

    //^ iii) getElementsByTagName()
    // let heading = document.getElementsByTagName('h1')
    // console.log(heading);

    //^ iv) querySelect()
    // let heading =document.querySelector('h1')
    // console.log(heading);

    //^ querySelectAll()
    // let heading = document.querySelectorAll('h1')
    // console.log(heading);

//~ 2. Modifying HTML content
    //^ innerHTML --> get ro set html content

    let section = document.getElementsByTagName('section')[0]
    // console.log(section);  //* HTMLCollection [section]
    // console.log(section.innerHTML); 
        //* output
        // <h1>head 1</h1>
        // <h1>head 2</h1>
        // <h1>head 3</h1>

    section.innerHTML ='<h2>hello from javascript</h2>'
    

    
    
    
    
     