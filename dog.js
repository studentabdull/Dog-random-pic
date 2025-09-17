let url ="https://dog.ceo/api/breeds/image/random";
let dogImg =document.querySelector("img");
let btn = document.querySelector("button");

btn.addEventListener("click", async ()=>{
    let message= await getdogImg();
    console.log(message);
    dogImg.setAttribute("src", message);
})

async function getdogImg(){
    try{
        let res = await axios.get(url);
        return res.data.message;
    }catch(e){
        console.log("ERROR-",e);
        return "not fact found";
    }
    
}