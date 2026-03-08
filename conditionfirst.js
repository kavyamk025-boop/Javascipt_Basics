// let no=Number(prompt("enter the number"));
// if(no%3==0){
//     console.log("yes divisible by 3")
// }
// else{
//     console.log("not divisible")
// }

// let no1=Number(prompt("enter the number"));
// if(no1%5==0){
//     console.log("yes divisible by 5")
// }
// else{
//     console.log("not divisible")
// }

// let no2=Number(prompt("enter the number"));
// if(no2%5==0 && no2%3==0){
//     console.log("yes divisible by 3 and 5")
// }
// else{
//     console.log("not divisible")
// }

// let java=Number(prompt("enter marks java"))
// let cc=Number(prompt("enter marks cc"))
// let c=Number(prompt("enter marks c"))
// let python=Number(prompt("enter marks python"))
// let dsa=Number(prompt("enter marks for dsa"))
// if (isNaN(java)||isNaN(cc)||isNaN(c)||isNaN(python)||isNaN(dsa) ||java<=0 ||java>=100||cc<=0 ||cc>=100|| python<=0 ||python>=100||c<=0 ||c>=100||python<=0 ||python>=100)
// {
//     console.log("enter valid input");
// }
// else if(java>=35 && cc>=35 && c>=35 && python>=35 &&dsa>=35)
//     {
//     console.log("you are pass");
// }
// else{
//     console.log("you are failed")
// }

// let time=Number(prompt("enter time"))
// if (time>12){
//     time=time-12
//     console.log("current time is ",time,"pm");
// }
// else if(time<0 || time>24){
//     console.log("not valid")
// }
// else{
//     console.log("current time is ",time,"am");
// }
let daw=new Date()
let da=daw.getDay();
console.log(daw.getDay());
if(da==1){
    console.log("monday")
}
if(da==2){
    console.log("Tuesday")
}b 
if(da==3){
    console.log("Wednessday")
}
if(da==4){
    console.log("Thursday")
}
if(da==5){
    console.log("Friday")
}
if(da==6){
    console.log("Saturday")
}
if(da==7){
    console.log("Sunday")
}