let data = fetch("https://fakestoreapi.com/products/")

//^ handling in traditional way
// .then((result)=>{
//     return result.json()
// })
// .then((fiinal)=>{
//     console.log(fiinal);
// })
// .catch((error)=>{
//     console.log(error);
    
// })

//^ handling in modern apporach
async function handling(){
    try{
        let result = await data
    let dtat1 = await result.json()
    console.log(dtat1);
    
}catch(error){
    console.log(error);
    
}
}
handling()