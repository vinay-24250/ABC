/* console.log("namaste");
setTimeout(() => {
  console.log("hello");
}, 2000);
console.log("hii");

const sum = (a, b) => {
  console.log(a + b);
};

const calculator = (a, b, sumCallBack) => {
  sumCallBack(a, b);
};

calculator(1, 2, sum);   
*/

// function getData(dataId, getNextData) {
//     return new Promise((resolve , reject) =>{
//            setTimeout(() => {
//     //console.log("data", dataId);
//    // resolve()
//    reject("error")
//     if(getNextData)
//     getNextData();
//   }, 6000)
//     });
// }

// getData(1 , () =>{
//     getData(2 ,() =>{
//         getData(3)
//     })
// })

// function getData(dataId) {
//   return new Promise((resolve, reject) => {
//     setTimeout(() => {
//       console.log("data", dataId);
//       resolve();
//     }, 2000);
//   });
// }

// // aysnc await

//  const data = async () =>{
//     await getData(1)
//     await getData(2)
// }

// data()

// getData(1)
//   .then((res) => {
//     return getData(2);
//   })
//   .then((res) => {
//     return getData(3);
//   })
//   .then((res) => {
//     console.log("success");
//   });

// function asyncFunction1() {
//   return new Promise((resolve, reject) => {
//     setTimeout(() => {
//       console.log("some data1");
//       resolve("success");
//     }, 2000);
//   });
// }

// function asyncFunction2() {
//   return new Promise((resolve, reject) => {
//     setTimeout(() => {
//       console.log("some data2");
//       resolve("success");
//     }, 2000);
//   });
// }

// console.log("fetching data 1");
// asyncFunction1().then((res) => {
//   console.log("fetching data2");
//   asyncFunction2().then((res) => {});
// });


// async await

// const api =  () =>{
//     return new Promise((resolve , reject) =>{
//        setTimeout(() =>{
//          console.log("weather data")
//         resolve(200)
//        } ,2000)
//     })
// }

// const getData = async () =>{
//     await api()
// }

// getData()

// async function hello(){
//     console.log("hello")
// }


const URL = "https://openlibrary.org/works/OL45804W/editions.json"

const getData = async () =>{
    let response = await fetch(URL);
    console.log(response)
    let data = await response.json();
    console.log(data)
}

getData()