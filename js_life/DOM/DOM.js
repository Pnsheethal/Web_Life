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

    // let section = document.getElementsByTagName('section')[0]
    // console.log(section);  //* HTMLCollection [section]
    // console.log(section.innerHTML); 
        //* output
        // <h1>head 1</h1>
        // <h1>head 2</h1>
        // <h1>head 3</h1>

    // section.innerHTML ='<h2>hello from javascript</h2>'
    

    //^ innertext
        // let section = document.getElementsByTagName('section')[0]
        // section.innerText = ' <h1>Hello From JAvascript</h1>' //* here we can't give the tag names it will not understand
        //* <h1>Hello From JAvascript</h1>


    //* create a image from js 
    // let section = document.getElementsByTagName('section')[0]
    // section.innerHTML= '<img src="https://th.bing.com/th/id/OIP.hkVIRsT93qEvJ8mqEqJZhQHaE7?w=252&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" alt="Image">'
    

//~ 3. Inserting Styling

// let section = document.getElementsByTagName('section')[0]
// section.style.color = 'yellow'
// section.style.backgroundColor='lightblue'
// section.style.fontSize='20px'
// section.style.backgroundImage= ' url(https://media.istockphoto.com/id/517188688/photo/mountain-landscape.jpg?s=612x612&w=0&k=20&c=A63koPKaCyIwQWOTFBRWXj_PwCrR4cEoOw2S9Q7yVl8=)'
// section.style.backgroundRepeat = 'no-repeat'
// section.style.backgroundSize ='cover'


//~ 4. getAttribute

// let image = document.getElementsByTagName('img')[0]
// console.log(image.getAttribute('src'));
// console.log(image.getAttribute('alt'));

//~ 5. setattribute
// let image = document.getElementsByTagName('img')[0]
// console.log(image.setAttribute('src','https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSICmPX7HVrXVG2gS_IWLY_caJf42RHkS3GgaBlU_cUAQ&s=10'));
// image.setAttribute('alt','cat image')


//~ 6. removeAttribbute
// let image = document.getElementsByTagName('img')[0]
// image.removeAttribute('src')
// image.removeAttribute('alt')

//~ 7. hasAttribute -- give in boolean values
// let image = document.getElementsByTagName('img')[0]
// console.log(image.hasAttribute('src'));

//^ Creating HTML element from js

// let head = document.createElement('h1')
// head.innerText = 'Hello from js'

// let bold = document.createElement('i','u')
// bold.innerText='Hello from javascript'
// document.body.append(bold)

//* to link to thae html

// document.body.append(head)


//* vedio tag
// let head = document.createElement('video');
// head.setAttribute('src', 'https://www.pexels.com/download/video/34476228/');
// head.setAttribute('controls', '');
// head.setAttribute('autoplay', '');
// head.setAttribute('loop', '');
// document.body.append(head);


//* task multple vedio
let videos =  document.createElement('video')
videos.setAttribute('loop',true)
videos.setAttribute('controls',true)
videos.setAttribute('autoplay',true)
videos.setAttribute('width','1000')
videos.setAttribute('height','1000')
let source1 = document.createElement('source')
source1.setAttribute('src',"https://www.pexels.com/download/video/40467236/")
videos.append(source1)
document.body.append(videos)


let videos1 =document.createElement('video')
videos1.setAttribute('loop',true)
videos1.setAttribute('controls',true)
videos1.setAttribute('autoplay',true)
videos1.setAttribute('width','1000')
videos1.setAttribute('height','1000')
let source2 =document.createElement('source')
source2.setAttribute('src','https://www.pexels.com/download/video/40773257/')
videos1.append(source2)
document.body.append(videos1)


let video2=document.createElement('video')
video2.setAttribute('loop',true)
video2.setAttribute('controls',true)
video2.setAttribute('autoplay',true)
video2.setAttribute('width','1000')
video2.setAttribute('height','1000')
let source3 = document.createElement('source')
source3.setAttribute('src','https://www.pexels.com/download/video/30148977/')
video2.append(source3)
document.body.append(video2)



    
    
     