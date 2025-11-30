//synchronous
//do the work at the same time
console.log('hello');
console.log('world');
console.log('na ja');

//asynchronous
//may not work  of the same time 
console.log('wait for ....');
setTimeout(() => {console.log('morning~')} , 2000)

//promise
//promise is also asynchronous too
//example :
//const promise = new Promise(function(resolve , reject) {})
async function dosomething(done) {
    return new Promise((resolve , reject) => {
        console.log('still waiting for .....');
        setTimeout(() => {
            done ? resolve('success') : reject('fail')
        } , 3000)
    })
}
console.log(dosomething());


 //use then with promise 
 async function thenDoSomeThing(result) {
    dosomething(result)
    .then((x) => {
        console.log( x + '. your activity is success');
    })
    .catch((error) => {
        console.log(`${error} , your activity fails`);
    })
 }

 thenDoSomeThing(false)
 

//using promise async/await

async function waitingSomething(result) {
    try{
        const x = await dosomething(result)
        console.log(x + ', your activity is success');
    } catch(e){
        console.log(`${error} , your activity fails`);
    }
}

waitingSomething(true)


// REST API
//Fetch 
// function Fetch(url) {
//     return new Promise(function(resolve , reject) {} )
// }


fetch('http://example.com/movie.json')
.then(response => response.json())
.then(data => console.log(data));

