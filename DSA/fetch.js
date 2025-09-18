fetch("https://fakestoreapi.com/users/abcd1528").then((response)=>{
    return response.json();
}).then((data)=>{
    console.log(data);
}).catch((error)=>{
    console.log(error.message);
})