// // // // // // // function wedding(){
// // // // // // //     console.log("wedding function is called");
// // // // // // // };
// // // // // // // wedding();
// // // // // // // wedding();
// // // // // // // wedding();
// // // // // // // function add(a,b){
// // // // // // //      console.log(a+b);
// // // // // // // }
// // // // // // // add(1,2);
// // // // // // // add(1212,123123);
// // // // // // // add(14575,14343);

// // // // // // // let a=["dsd","dsa","fdf"]
// // // // // // // let b=[1,2,3,4]
// // // // // // // console.log(a+b);
// // // // // // // console.log(...a,"dsa")
// // // // // // // console.log(...a,"dsd")


// // // // // // function onlyeven(a){
// // // // // //     if(a==[])
// // // // // //         { console.log("enter valid array");}
// // // // // //     for(let i=0;i<a.length;i++){
// // // // // //         if(a[i]%2!=0)
// // // // // //             {
// // // // // //             a.splice(i,1);
// // // // // //         }
// // // // // //     }
// // // // // //     console.log("The current array conataining only even numbers is",a)
// // // // // // }
// // // // // // let z=[1,2,3,1,3,2,1,2,3,3223,57654];
// // // // // // onlyeven(z)
// // // // // // onlyeven([])


// // // // // function greet(){
// // // // //     console.log("hello all this is kavya ");
// // // // //     console.log("going to make some change  ");
// // // // // }
// // // // // greet()
// // // // function sub(a=prompt("enter the first number"),b=prompt("enter the second number")){
// // // //     let c=a-b;
// // // //     console.log(c,"substracted ",a,"-",b);
// // // // }
// // // // sub();
// // // function add(a){
// // //     if(a==[])
// // //          { console.log("enter valid array");}
// // //      for(let i=0;i<a.length;i++){
// // //      if(a[i]%2!=0)
// // //              {
// // //              a.splice(i,1);
// // //          }
// // //    }
// // //    console.log(a) 
// // // }
// // // add([1,2,3,4,5]);
// // // function addd(){
// // //     let a=1;
// // //     let b=3;
// // //     let c=a-b;
// // //     console.log("substraction ",c)
// // // }
// // // addd();


// function conca(a="ravi",b="shastry"){
//     let c=a.concat(b);
//     console.log(c,"concatenation");
// }
// conca();
// let a="kavya"

// function conca1(a="ravi"){
//     let c=a.repeat(5);
//     console.log(c,"repeated");
// }
// conca1();
// function conca2(a="ravi shastry dcl"){
//     let c=a.split(" ");
//     console.log(c,"splitting");
// }
// conca2();
// function concao(a="ravi shastry dcl"){
//     let c=a.toUpperCase();

//     console.log(c,"touppercase");
// }
// concao();
// function conca3(a="ravi shastry dcl"){
//     let c=a.toLowerCase();
//     console.log(c,"tolowercase");
// }
// conca3();
// function conca4(a="ravi shastry dcl"){
//     let c=a.charAt("a");
//     console.log(c,"chrat");
// }
// conca4();

// function conca5(a="ravi shastry dcl"){
//     let c=a.endsWith("r");
//     console.log(c,"endswith");
// }
// conca5();

// function conca6(a="ravi shastry dcl"){
//     let c=a.includes("g");
//     console.log(c,"includes");
// }
// conca6();
// function concarepl(a="ravi shastry dcl"){
//     let c=a.replace("a","b");
//     console.log(c,"replacing");
// }
// concarepl();
// function concamatch(a="ravi shastry dcl"){
//     let c=a.match("a");
//     console.log(c,"matching");
// }
// concamatch();



// // function add(){
// //     let a=34;
// //     let b=323;
// //     let c=a+b;
// //     console.log("addition",c);
// // }
// // add();
// // function add1(){
// //     let a=34;
// //     let b=323;
// //     a+=b;
// //     console.log("asignment addition",a);
// // }
// // add1();
// // function add2(){
// //     let a=34;
// //     let b=323;
// //     a-=b;
// //     console.log("substraction asignment",a);
// // }
// // add2();

// // function add3(){
// //     let a=34;
// //     let b=323;
// //     a/=b;
// //     console.log("division assignment",a);
// // }
// // add3();

// // function add4(){
// //     let a=34;
// //     let b=323;
// //     a*=b;
// //     console.log("division assignment",a);
// // }
// // add4();

// // function add5(){
// //     let a=34;
// //     let b=323;
// //     a**=b;
// //     console.log("division assignment",a);
// // }
// // add5();


// // function add6(){
// //     let a=34;
// //     let b=323;
    
// //     console.log(a>b);
// // }
// // add6();
// // function add7(){
// //     let a=34;
// //     let b=323;
    
// //     console.log(a<=b);
// // }
// // add7();
// // function add8(){
// //     let a=34;
// //     let b=323;
    
// //     console.log(a>=b);
// // }
// // add8();
// // function add9(){
// //     let a=34;
// //     let b=323;
    
// //     console.log(a!=b);
// // }
// // add9();

// // function add10(){
// //     let a=34;
// //     let b=323;
    
// //     console.log(a==b);
// // }
// // add10();
// // function add11(){
// //     let a=34;
// //     let b=323;
    
// //     console.log(a&&b);
// // }
// // add11();
// // function add12(){
// //     let a=34;
// //     let b=323;
    
// //     console.log(a||b);
// // }
// // add12();
// // function add13(){
// //     let a=34;
// //     let b=323;
    
// //     console.log(a&&b||a&&b);
// // }
// // add13();
// // function add14(a){
// //     let b=a
// //     a.split("");
// //     console.log(a);
// //     let total=0
// //     for (let i=0;i<a.length;i++){
// //         total+=(i*i*i);
// //     }
// //     total.toString();
// //     if(total===b){
// //         console.log("armstrong number");
// //     }
// //     else{
// //         console.log("not armstrong number");
// //     }
// // }
// // add14(234);
// // let z=123;
// // z.toString();
// // console.log(z);

// let a=[1,23,3,1,21,2,33,33,12]
// a.push(2)
// console.log(a);
// // function arr1(a){
// //     a.push(2);
// //     console.log("pushing",a)
// // }
// // arr1();

// function arr2(a){
    
//     console.log("poping",a.pop())
// }
// arr2();
// function arr3(a){
//     a.unshift(2);
//     console.log("unshifting",a)
// }
// arr3();

// function arr4(a){
//     a.shift();
//     console.log("shifting",a)
// }
// arr4();

// function arr5(a){
//     a.reverse();
//     console.log("reversing",a)
// }
// arr5();

// function arr6(a){
//     a.split("");
//     console.log("splitting",a)
// }
// arr6();
// function arr7(a){
//     a.slice(1);
//     console.log("slicing",a)
// }
// arr7();

// function arr8(a){
//     a.splice(2,3);
//     console.log("splicing",a)
// }
// arr8();

function concate(a,b){
    let c=a.concat(b);
    console.log(c);
}
concate("ff","da");


function conca(a="ravi",b="shastry"){
    let c=a.concat(b);
    console.log(c,"concatenation");
}
conca();


function conca1(a){
    let c=a.repeat(5);
    console.log(c,"repeated");
}
conca1("ravi shastry dcl");
function conca2(a){
    let c=a.split(" ");
    console.log(c,"splitting");
}
conca2("ravi shastry dcl");
function concao(a){
    let c=a.toUpperCase();

    console.log(c,"touppercase");
}
concao("ravi shastry dcl");
function conca3(a){
    let c=a.toLowerCase();
    console.log(c,"tolowercase");
}
conca3("ravi shastry dcl");
function conca4(a){
    let c=a.charAt("a");
    console.log(c,"chrat");
}
conca4("ravi shastry dcl");

function conca5(a){
    let c=a.endsWith("r");
    console.log(c,"endswith");
}
conca5("ravi shastry dcl");

function conca6(a){
    let c=a.includes("g");
    console.log(c,"includes");
}
conca6("ravi shastry dcl");
function concarepl(a){
    let c=a.replace("a","b");
    console.log(c,"replacing");
}
concarepl("ravi shastry dcl");
function concamatch(a){
    let c=a.match("ravi","a");
    console.log(c,"matching");
}
concamatch("ravi shastry dcl");



