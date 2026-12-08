                                                                JAVA SCRIPT NOTES

high level programming lang which use to create the interactive web pages
only lang inderstood by browser
it's a scripting language
it is lang use at browser side as well as server sideit is commonly and popular language

charactersics (5):
    1.client-side scripting lang:runs inside the browsr(chrome),no need for server to process evey action
            (REPL (read evaluate print loop) env:envernoment where we can directly execude the code no needfolder  )
    2.dynamiclly typed lang :no need to define the variable types,it take automatically detects the type at run time
    3.weakly typed lang : allows operations b/t differnt datat types.it may cause unexcepted behvouior that's y it called as(weekly typed)
    4.interpreted lang :executs line by line in the browser
    5.synchronous in nature(single-thread):executes one task at a time in order,can cause delays if one task takes too long
                but also support the asynchronous

        6. Case-sensitive language
        JavaScript distinguishes uppercase letters from lowercase letters.
        7. Event-driven language
        JavaScript can respond to events such as mouse clicks, key presses, and form submissions.
                When the user clicks the button, JavaScript displays an alert.
        8.DOM manipulation
        JavaScript can access and modify HTML elements and their content or styles through the Document Object Model (DOM)

ways to add JS:
        internal JS: by using <script> tag at end of the body tag
        external js:writing the code in other file by using .js and connecting to HTML
        inline js:

variable: a variable is like a container that stores data
ways to declare variable:
                var:    only declarazition is possible using  var
                        intialization and declarazition can be done in difffernt line
                        intialization and declarazition can be done in same line
                        re-intialization is possible
                        re-declarazition is possible

                let:   only declarazition is possible using  let
                        intialization and declarazition can be done in difffernt line
                        intialization and declarazition can be done in same line
                        re-intialization is possible
                        re-declarazition is not - possible


                const: only declarization is not possible using const
                        intialization and declarazition can not done in difffernt line
                        intialization and declarazition can be done in same line
                        re-intialization is not  possible
                        re-declarazition is not - possible
DataType:
        primitive datatype: 7 types deails with single data
                number: it contain intergers and decimal (1,2.3,55..etc)
                string: combination of char enclosed with single or double quotes
                boolean:true (1)or false(0)
                null: the typeof null is object :
                        it give object as a output when we check for the typeof it  bcz it is bug in javascript (object)
                undefined: a variable that exist but has no value assigned yet

                symbol: even though the data is same it will create the unique identity or variable
                                it will give a unique reference
                big-int:to spificy this we need to add the "n"
        non-primitive datatype:3
                object:
                array:
                function:


Operators:
1. Unary Operator: work on single operator
        1. Unary +:converts an oprand to a num
        2. Unary -: create the negative value
        3. Increment (++): 
              pre-increment (++a)
              post-increment (a++)
        4. Decrement (--)
        5. Logical not: (!)

2. Arthmetic operaotr 
3. Comparsion:boolean output
        equal to (==) :it will check only value not the datatype
        not equal to (!=)
        strict equal(===):it will check the value as well as datatype also 
        strict not equal to(!===)
        greater than(>):
        lesser than(<):
        greater equal to(>=):
        lesser than equal to(<=)

4. Bitwise operator:
        AND (&)
        OR (|)
        XOR ()
        NOT
5. Logical 
6. ternary
7. Assignmnet operator:
        simple assignmnet (=) : assign the value
        addition assignment(+=) : 
        subtraction assignment(-=):
        modules assignment(%=):
        multiplication(*=)
        division(/=)





looping: is a way to repeat a block of code multiple times based on a condition
Functions: 
        reusable block of code to perform a specific task  .
        It executes when they were called.
        avoid the repetition of code

parameters: is a variable defined in a function's definition
arguments: are the actual values when ever function is called
return: The return statement stops the execution of a function and returns a value.
        should be written at last line of the funcction body

types of function:
        1. named func: if func having a name is known as named function
                         it is also called as function declaration
        2. anonymous func:  a function doesn't have any name
        3. arrow func: shorter way of writing func
                        it is also called as fat arrow function 
                        writing the tradationalin modern apporach 
                        syntax: () => {}
        4. callback func is a function passed into another function as an arrgumnets 
        5. HOF func ( higher order function): which accept a callback function as an parameter  or returning it's function is know as hof function
                       

function expression: if we store a function in a variable is know as function expression

                difference b/w function declaration and expression

not mentioning return keyword it is a : implicit return
writing the return keywoed: explict return


string: im-mutable
        types:
        1. string literals
            * using single quotes
            * double quotes
            * backtick (templete_ literal) is use for static
            and interpolition is for dynamic purpose
        2. string object:
        the output will be in the from of 
            * [String: 'java script']
                object
string methods:
        static methods:
                        string.fromcharcode: fromcharcode it work only the range of 65,000
                        string,fromcodepoint : fromcodepoint will work on above 65,000
                        string.raw: code will give the exact code will be output use backtick
        string Instance (25):
                        at() -->return the char at specified position  both positive and negative index will work
                                return type is string
                        charat() -->return the char at specified position but work in positive index
                                        if we give negative index it will give empty space
                        charcodeat()-->return unicode at specified index
                        concat() --> concate one or more str
                        includes()--> check if a string contains a specified substring
                                        return in boolean values 
                        indexof()-->returns the index of the first occurance of a specified substring if not found return -1
                        lastindexof() --> return the index last occurance
                        slice()-->
                        substring()-->
                        split()---> split a str into a array based on separator
                        touppercase()-->
                        tolowercase()-->
                        tolocallowercase()
                        tolocaluppercase()
                        trim()--> it will remove the space starting and ending 
                        trimsart
                        trimend
                        startwith: Checks whether a string starts with a specified character or substring.
                        endswith: Checks whether a string ends with a specified character or substring.
                        repeat: Returns a new string containing the original string repeated a specified number of times.
                        padstart: Adds characters to the beginning of a string until it reaches the specified length.
                        padend: Adds characters to the end of a string until it reaches the specified length.
                        replace:
                        replaceall
                        tostring

Non-primitive data:
array: is mutable   
        use to store multiple values in a single variable    
        typeof array is object        

ways to create:
        * using array literal
        * using array constructor:  if we pass single item in array it will consider as the length

array methods:
        static methods (3):
                Array.from{} : converts an iterable or array-like object into an array
                       we can't itterate on boolean and numbers only string
                Array.isArray():it will check given data is array or not 
                                always return boolean values 
                Array.of()=> creates a new array using the given values.
                                    it will return the data in array
                                if we give the single item it will take as item only
                
        instance methods (31):
                1        push(): add one or more element at end of the array
                2       pop(): remove the end element
                3        shift():remove the starting of the array
                4       unshift():add an element at start of an array
                5       slice(): return a shallow caopy of a portion of array into a new array
                6       splice():changes the contents of an array by removing,replacing,or adding elements
                               it will return the 
                               if i don't want to delete the items in array but need to add the items for that we need togive the deletecount as 0
                7       concat(): merge the 2 or more array and retrn new array
                8       reverse(): reverse the array
                9       join(): convert the array into a string by specified seperator
                10       indexof()-->returns the index of the first occurance of a specified substring if not found return -1
                11      lastindexof() --> return the index last occurance
                12       includes()--> check if a array includes a specified element or not
                13       entries(): return the object of key ,value pair by using the iterative for it will give in nested array
                14      keys()
                15      values()
                16      every():

Object: 

typecasting: Type casting means converting one data type into another data type.
        types:
                Implicit Type Casting (Type Coercion)
                Explicit Type Casting (Type Conversion)
        
truthy and falsy: 
        Falsy means values that are considered false in a Boolean condition.
                Value	Meaning
                false	Boolean false
                0	Zero
                -0	Negative zero
                0n	BigInt zero
                " "	Empty string
                null	No value
                undefined	Value not assigned
                NaN	Not a Number
        Truthy values
        Truthy means values that are considered true in a Boolean condition
        Some common truthy values:
        - Any non-zero number: 10, -5, 1
        - Any non-empty string: "hello", "JavaScript"
        - Empty array: []
        - Empty object: {}
        - "0"
        - "false"



Hoisting : Hoisting is JavaScript's behaviour of processing variable and function declarations before executing the code.
                it will work on let,const and var it will be hosting

                **Hoisting in JavaScript** is a mechanism where variable and function declarations are moved to the top of their scope before code execution.

              Yes. Both let and const are hoisted, but they remain in the Temporal Dead Zone until initialization. Therefore, they cannot be accessed before their declaration is executed.


creation phase and execution phase:
Creation Phase (Memory Creation Phase)
During the creation phase, JavaScript prepares memory for variables and functions before executing the code.

1. What happens?
- Memory is allocated for variables.
- var variables are initialized with undefined.
- let and const variables are allocated but remain uninitialized (TDZ).
- Function declarations are stored with their complete function definition

2. Execution Phase (Code Execution Phase)
During the execution phase, JavaScript executes the code line by line.

What happens?
- Values are assigned to variables.
- Functions are executed when called.
- Expressions are evaluated.
- Output is produced.

Scope:
        types:
                Global Scope: the variable which is declare outside the function and block and can access at anywhere in the program
                Functional Scope:the variable which aare declare inside the function and calling inside the function only
                Block Scope: mention in {}
                if the data is declear by using the var inside the function it can access outside of the function
                but let and const will not access outside the block 

Object: This are the
        internally it will store in nthe form of strings
        it will not maintain the order
        if it have a key-value pair it will known as property

Why do we use Object when we have the array(imp fro interview)

Modules:
Instead of writing all the code in one JavaScript file, we can create separate files and share functions, variables, classes, and objects between them.
types:
        ES MODULE:
                
        COMMON MODULE:
                export → To send variables, functions, classes, etc. from one file.
                import → To receive variables, functions, classes, etc. into another file.


-promise
        pending
        fullfiled/success
        reject/failure
        settaled



        
const cart = [
    { id: 1, name: "Laptop", price: 50000, quantity: 1 },
    { id: 2, name: "Mouse", price: 500, quantity: 2 },
    { id: 3, name: "Keyboard", price: 1500, quantity: 1 }
];

// 1. Calculate the total cart value.
let total = cart.reduce((sum, product) => {
    return sum + (product.price * product.quantity);
}, 0);

console.log("Total Cart Value:", total);


// 2. Find products whose price is greater than 1000.
let expensiveProducts = cart.filter(product => product.price > 1000);

console.log("Products above 1000:", expensiveProducts);


// 3. Create a new array containing only product names.
let productNames = cart.map(product => product.name);

console.log("Product Names:", productNames);


// 4. Find the product with ID 2.
let selectedProduct = cart.find(product => product.id === 2);

console.log("Product with ID 2:", selectedProduct);


// 5. Increase the quantity of product ID 1 without directly modifying the original array.
let updatedCart = cart.map(product => {
    if (product.id === 1) {
        return { ...product, quantity: product.quantity + 1 };
    }
    return product;
});

console.log("Updated Cart:", updatedCart);
console.log("Original Cart:", cart);







const students = [
    { name: "Aadi", marks: 85 },
    { name: "Rahul", marks: 75 },
    { name: "Sneha", marks: 92 },
    { name: "Priya", marks: 78 },
    { name: "Kiran", marks: 65 }
];

// 1. Filter students who passed (marks >= 35).
let passedStudents = students.filter(student => student.marks >= 35);

console.log("Passed Students:", passedStudents);


// 2. Find the student who scored the highest marks.
let highestStudent = students.reduce((highest, student) => {
    return student.marks > highest.marks ? student : highest;
});

console.log("Highest Scorer:", highestStudent);


// 3. Calculate the average marks.
let average = students.reduce((sum, student) => {
    return sum + student.marks;
}, 0) / students.length;

console.log("Average Marks:", average);


// 4. Create a new array containing only student names.
let studentNames = students.map(student => student.name);

console.log("Student Names:", studentNames);


// 5. Sort students based on marks in descending order without modifying the original array.
let sortedStudents = [...students].sort((a, b) => b.marks - a.marks);

console.log("Sorted Students:", sortedStudents);

console.log("Original Students:", students);