
// post all

// let data = [
//     {
//         "id": "1",
//         "name": "siva"
//     },
//     {
//         "id": "2",
//         "name": "krishna"
//     },
//     {
//         "id": "3",
//         "name": "bhargav"
//     }
// ]
// let options = {
//     method: "POST",
//     headers: {
//         "content-Type": "application/json"
//     }
// }
// for (let i = 0; i < data.length; i++) {
//     let obj = data[i];
//     options.body = JSON.stringify(obj);
//     fetch("http://localhost:3000/data", options)
//         .then(res => {
//              if(res.ok){
//                 console.log(res.status,res.statusText);
//              }
//              else{
//                 console.log("something wrong");
//              }
//         }).catch(data=>console.log(data)
//         )
// }




// delete all

        fetch("http://localhost:3000/data",{
    "method":"GET"
}).then(res=>res.json())
.then(data=>{
    for(let i=0;i<data.length;i++){
        fetch(`http://localhost:3000/data/${data[i].id}`,{
            "method":"DELETE"
        }).then(res=>{
            if(res.ok){
                console.log(res.status,res.statusText);      
            }
            else{
                console.log("something went wrong");           
            }
        })
    }
}).catch(data=>console.log(data))
