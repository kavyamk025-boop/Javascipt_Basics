// // // // // // //prime number program
// // // // // // // console.log("hello");
// // // // // // // function prime(a) {
// // // // // // //   if (a < 2) {
// // // // // // //     return console.log("not a prime");
// // // // // // //   }
// // // // // // //   i = 2;
// // // // // // //   while (i * i <= a) {
// // // // // // //     if (a % i==0) {
// // // // // // //       console.log("not a prime number");
// // // // // // //       return;
// // // // // // //     }
// // // // // // //     i++;
// // // // // // //   }
// // // // // // //   console.log("a prime");
// // // // // // // }
// // // // // // // prime(178);


// // // // // // //second largest in list
// // // // // // let a=[1,2,3,4,5,6,3267657,34454];
// // // // // // function max(a){
// // // // // //      let max=-Infinity
// // // // // //      let secmax=-Infinity
// // // // // //     for(let i=1;i<a.length;i++){
// // // // // //         if(a[i]>max){
// // // // // //              secmax=max;
// // // // // //              max=a[i];
// // // // // //         }
// // // // // //         else(a[i]>secmax  && a[i]!=max)
// // // // // //         {
// // // // // //             secmax=a[i]
// // // // // //         }
// // // // // //     }
// // // // // // console.log(secmax)


// // // // // // } 
// // // // // // max(a);

// // // // // let day=7
// // // // // switch(day){
// // // // //     case 1:
// // // // //         console.log("monday")
// // // // //         break;
// // // // //     case 2:
// // // // //         console.log("tuesday")
// // // // //     case 3:
// // // // //         console.log("wednesday");
// // // // //         break;
// // // // //     case 4:
// // // // //         console.log("thursday");
// // // // //         break;
// // // // //     case 5:
// // // // //         console.log("fridday");
// // // // //         break;
// // // // //     case 6:
// // // // //         console.log("saturday");
// // // // //         break;
// // // // //     case 7:
// // // // //         console.log("sunday");
// // // // //         break;                        
// // // // // }





// // // // //reverese without reverse
// // // // let a=[4,5,35,675]
// // // // // console.log(a.reverse())
// // // // let b=a.pop()
// // // // let c=a.pop()
// // // // let d=a.pop()
// // // // let e=a.pop()
// // // // console.log(b,c,d,e)


// // // //remove duplicate
// // // let a=[12,324,2,1,2,3]
// // // for(let i=0;i<a.length;i++){
// // //     for(let j=i+1;j<a.length;j++){
// // //         if(a[i]==a[j]){
// // //             a.splice(j,1)
// // //         }
// // //     }
// // // }

// // // console.log(a)
// // let a=[1,2,3,4,5,6,7,8,9,0];
// // console.log(a)
// // function shift(a,n){
// //     let s=[];
// //     for(i=0;i<a.length;i++){
// //         s[(i+n)%(a.length)]=a[i];
// //     }
// //     console.log(s)
// // }
// // shift(a,4)


// let a=[1,2,3,2,2,4,5,3,4,5,6,3,3,2];
// feq={};
// for (let num of a){
//     feq[num]=(feq[num]||0)+1
// }
// console.log(feq)


// // for(let i=0;i<a.length;i++){
// //     let count=0;
// //     for(let j=0;j<a.length;j++){
// //         if(a[i]===a[j]){count+=1}
            
// //     }

// //     console.log("count of",a[i],"is",count)
// // }

// let a=153;
// let b=a;
// let r=a.toString();

// let total=0;
// for(let i=0;i<r.length;i++){
//     total+=r[i]**3;
// }
// if (total==b){
//     console.log("yes");
// }
// else{
//     console.log("no");
// }
// let a=[3,0,3,0,6];
// let count=0;
// function min(a,b){
//     if(a>b){
//         return a;
//     }
//     else{
//         return b;
//     }
// }
// for(let i=1;i<a.length-1;i++){
//     let final=min(a[i-1],a[i+1])-a[i];
//     count+=final;
// }
// console.log("count is",count);


let a=[1,2,43,43,11,2,3,1];
function sort(a){
   for(let i=0;i<a.length;i++){
    for(let j=0;j<a.length;j++){
        if(a[i]>a[j]){
            temp=a[i]
            a[i]=a[i+1]
            a[i+1]=temp

        }
    }
   }
   console.log(a);
}