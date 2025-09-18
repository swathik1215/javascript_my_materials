
// regular promise with multiple then
let p = new Promise((resolve,reject)=>{
    let data = true;
    if(data){
        resolve({mes:"successfully data fetched!",a:10,b:30});
    }else{
        reject("error")
    }
})

p.then(({mes,a,b})=>{
    console.log(mes);
    return a+b;
}).then((n)=>{
    if(n%2==0){
        return "User1 win!";
    }else{
        return "user2 win!"
    }
}).then((m)=>{
    console.log(m);
}).catch((err)=>{
    console.log(err);
}).finally(()=>{
    console.log("The end");
})

// asunc, await /-*ry-catch
async function handleNp(){
    try{
        const res = await new Promise((resolve,reject)=>{
            let d = true;
            if(d){
                resolve({mes:"data!",a:108,b:896});
            }else{
                reject("error");
            }
        });
        console.log(res.mes);
        const mul = res.a*res.b;
        console.log(mul);
    }catch(err){
        console.log(err);
    }finally{
        console.log("end");
    }
}

handleNp();