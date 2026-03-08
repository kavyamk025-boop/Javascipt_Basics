// // // // // // // function bt(){
// // // // // // //     console.log("hi");

// // // // // // // };
// // // // // // a="kavya";
// // // // // // z="sabdhj"
// // // // // // let b=(a.slice(0,5));
// // // // // // console.log(b);
// // // // // // let c=(a.slice(5));
// // // // // // console.log(c);
// // // // // // let d=(z.slice(4));
// // // // // console.log(d);
// // // // i got dairy milk silk for this
// // // // // y = "                 hfdjkfhdbvb                        ";
// // // // // console.log(y.substring);
// // // // // z = y.toUpperCase();
// // // // // console.log(z);
// // // // // let w = y.toLowerCase();
// // // // // console.log(w);
// // // // // let n = 100;
// // // // // console.log(n.toString());
// // // // // console.log(y.length());
// // // // // console.log(y.trimEnd());
// // // // // console.log(y.length());
// // // // // console.log(y.trimStart());
// // // // // console.log(y.length());

// // // // let a="ravishatry";
// // // // let add="bangalore";
// // // // let com="dheecodinglab";
// // // // let c=(a.slice(0,a.length/2));
// // // // let d=(a.slice(a.length/2));
// // // // let g=(add.slice(0,a.length/2));
// // // // let f=(add.slice(a.length/2));
// // // //  let v=c.concat(g).concat(d).concat(f);
// // // // console.log(v);
// // // // let q=(v.slice(0,a.length/2));
// // // // let u=(v.slice(a.length/2));
// // // // let com1=(com.slice(0,a.length/2));
// // // // let com2=(com.slice(a.length/2));
// // // // let x=q.concat(com1).concat(u).concat(com2).concat(u);
// // // // console.log(x);
// // // // let ab=(x.repeat(5));
// // // // let o=(ab.slice(0,ab.length/2));
// // // // let p=(ab.slice(ab.length/2));
// // // // let kl=(a.toUpperCase())
// // // // let y=o.concat(kl).concat(p);
// // // // console.log(y);

// // // // let a=1000.67864576785638567589658566585687;
// // // // console.log(a.toFixed(1*8));
// // // // console.log(a.toPrecision(6));
// // // // console.log(Math.round(a));
// // // // console.log(Math.cos(a));
// // // // console.log(Math.sqrt(a));
// // // // console.log(Math.trunc(a));
// // // // console.log(Math.asin(a));
// // // // console.log(Math.cbrt(a));
// // // // console.log(Math.ceil(a));
// // // // // console.log(Math.floor(
// // // // // console.log(Math.max{4,32,35,6,32,3233});

// // // // let a=((Math.floor(Math.random()*10))).toString();
// // // // let b=((Math.floor(Math.random()*10))).toString();
// // // // let c=((Math.floor(Math.random()*10))).toString();
// // // // let d=((Math.floor(Math.random()*10))).toString();
// // // // let e=((Math.floor(Math.random()*10))).toString();
// // // // console.log(a,b,c,d,e);

// // // // let date=new Date();
// // // // console.log(date.getDate());
// // // // console.log(date.getDay());
// // // // console.log(date.getMonth());
// // // // console.log(date.getFullYear());
// // // // console.log(date.getHours());
// // // // console.log(date.getMinutes());
// // // // console.log(date.getMilliseconds());
// // // // console.log(date.getTime());
// // // // console.log(date.getUTCHours());
// // // // a=100;
// // // // b=200;
// // // // console.log(a+b);
// // // // console.log(a-b);
// // // // console.log(a*b);
// // // // console.log(a/b);
// // // // console.log(a%b);
// // // // console.log(a**b);
// // // // console.log(++a);
// // // // console.log(a++);
// // // // console.log(--a);
// // // // console.log(a--);
// // // // let r=10;
// // // // let p=5;
// // // // console.log(r=p);//15
// // // // console.log(r-=p);//5
// // // // console.log(r*=p);//50
// // // // console.log(r/=p);//2
// // // // console.log(r**=p);//100000

// // // //comparison operator

// // // //let a=200;
// // // //let b=200;
// // // //console.log(a<b);
// // // //console.log(a>b);
// // // //console.log(a<=b);
// // // //console.log(a>=b);
// // // //console.log(a==b);
// // // //console.log(a===b);
// // // //console.log(a!=b);

// // // function rev(a){
// // // let reve=""
// // // for(let i=a.length-1;i>=0;i--){
// // //     reve=reve+a[i];
// // // }

// // // if (a==reve){
// // //     console.log("Palindrome");

// // // }
// // // else{
// // //     console.log("Not a Palindrome")
// // // }
// // // }
// // // console.log(rev("kavak"));

// // function pnz(n){
// //     if( n<0){
// //        return console.log("Negative number");
// //     }
// //     else if(n==0){
// //         return console.log("Number is Zero");
// //     }
// //     else{
// //         return console.log("Positive Number");
// //     }
// // }
// // console.log(pnz(20));
// // console.log(pnz(-1));
// // console.log(pnz(0))
// function rd(a){
//     let s=[]
//     for(let i=0;i<a.length-1;i++){
//         for(let j=i+1;j<a.length;j++){
//             if(a[i]!=a[j]){
//                  s[i]=a[i];
//             }

//         }
//     }
//     console.log(s)
// }
// let b=[1,2,34,5,565,565,1,2,34];
// rd(b);

function nonr(a) {
    
  for (let i=0;i<a.length;i++) {
    count=0
    for (let j=0;j<a.length;j++) {
      if (a[i] === a[j]) {
        count++;
        
      }
      
    }
    if(count===1){
    return a[i]
  }
  }
  
}

console.log(nonr("kkavvyaaa"));
