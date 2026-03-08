// let age=prompt("enter age");
// if(age<0 ||age>120){
//     console.log("enter valid age");
// }
// else if(age>=18){
//     console.log("eligible to vote");
// }
// else{
//     console.log("not eligible to vote");
// }

// let user=prompt("enter items")
// if(isNaN(user)){
//     console.log("string");

// }
// else{
//     console.log("number")
// }

// let num=Number(prompt("enter to check if number is positive,negative,zero"));
// if(isNaN(num)){
//     console.log("enter number only");
// }
// else if(num<0){
//     console.log("number is negative");
// }
// else if(num==0){
//     console.log("number is zero");
// }
// else{
//     console.log("number is positive");
// }

// let user=prompt("enter the gender");
// if(user=="m"|| user=="male" || user=="Male"){
//     console.log("Gender is a Male");
// }

// else if(user=="f"|| user=="female" || user=="Female"){
//     console.log("Gender is a female");
// }
// else{
//     console.log("enter valid input");
// }

// let n = prompt("Enter number to check zero or not");
// if(isNaN(n)){
//     console.log("Enter Valid Number");
// }  
// else if (n===0) {
//   console.log("Number is zero");
// } else {
//   console.log("not a Zero");
// }
let a=Number(prompt("enter item"));
if(typeof(a)===String){
    console.log("number");
}
else{
    console.log("string");
}