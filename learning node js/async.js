const Promise = require('promise')
function getName(){
    return new Promise((resolve,reject)=>{

        setTimeout(()=>{
            resolve('mehak')

        },3000)

    })
}

function getNum(){
    return new Promise((resolve,reject)=>{

        setTimeout(()=>{
            resolve('702561231280256')

        },3000)

    })
}

// Promise.all([getName(),getNum()]).then((result)=>{
//     console.log(result);
// })


async function getUser() {
    let name = await getName()
    console.log(name);
    let num = await getNum()
    console.log(num);
    
}
getUser()