// const email = document.querySelector(".input");
// const button = document.querySelector(".btn");
// const count = document.querySelector(".para");


// button.addEventListener("click",function(){
    
//  let input = email.value;
//  let domain = input.split("@");
//  let part = domain[1];
//  let FinalDomain = part.split(".")[0];

// count.textContent = FinalDomain;  
// });



// const names = document.querySelector(".name");
// const addbtn = document.querySelector(".btn1");
// const printbtn = document.querySelector(".btn2");
// const count = document.querySelector(".para");

// let arr =  [];

// addbtn.addEventListener("click",function(){
//     let print = names.value;
//     arr.push(print);
//     names.value = "";
//  console.log(arr);

// });

// printbtn.addEventListener("click",function(){
   
//     count.textContent = arr.reverse().join(", ");


// })



const num = document.querySelector(".num");
const addbtn = document.querySelector(".btn1");
const printbtn = document.querySelector(".btn2");
const count = document.querySelector(".para");


let arr =  [];

addbtn.addEventListener("click",function(){
    let print = num.value;
    arr.push(print);
    num.value = "";
 console.log(arr);

});

printbtn.addEventListener("click",function(){
   arr.sort((a,b)=> a-b);
    count.textContent = arr.join(", ");


});



