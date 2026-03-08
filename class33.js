
// // // // let a=[[2,34,3,[[44],[2,34,3,44],2],45,34,23,,45,45]];
// // // // let c=a.flat(Infinity);
// // // // c.pop();
// // // // c.pop();
// // // // console.log(c);
// // // // let b=["fsdhf","fjksfhk","fjdfgdh"];
// // // // // console.log(a.concat(b));
// // // // // console.log(a);
// // // // // // console.log(b);
// // // // // // console.log(a.flat(Infinity));
// // // // // console.log(b.includes("fsdhf","kavya"));
// // // // // // console.log(b.includes("fjdfgdh"));
// // // // // console.log(b.indexOf("fjdfgdh"));
// // // // // console.log(b.push("a"))

// // // // // // console.log(b);
// // // // // let g="kavya";
// // // // // let h=g.split("");
// // // // // console.log(h);
// // // // // console.log(h.join(""));
// // // // a=["f","g","f","g","r","v","d","v"];

// // // // console.log(a.lastIndexOf("f"));
// // // // console.log(a.pop());
// // // // console.log(a.pop());
// // // // console.log(a.pop());
// // // // console.log(a.pop());
// // // // console.log(a.pop());
// // // // console.log(a.pop());
// // // // console.log(a.pop());
// // // // console.log(a.pop());
// // // // console.log(a.pop());
// // // // console.log(a.length);
// // a=[1,2,3,4,5,5,6];
// // // console.log(a.push(1));
// // // console.log(a);
// // // console.log(a.reverse());
// // console.log(a.shift());
// // console.log(a.shift());
// // console.log(a.shift());
// // console.log(a.shift());
// // console.log(a.shift());
// // console.log(a.shift());
// // console.log(a.shift());
// // console.log(a.shift());
// // console.log(a);
// // console.log(a.unshift("ka"));
// // console.log(a);
// let a=["kavya","kavana","chandana","kahs"];
// // console.log(a.splice(2));
// // a.shift();
// // a.unshift("chetu")
// // console.log(a);
// let b=["a","b","c","d","e"];
// console.log((b.slice(0,3).reverse()).concat(b.slice(3).reverse()))
// // // let f=b.slice(0,2).reverse();
// // // console.log(f);
// // let g=b.slice(3,1);
// // console.log(g)
// // // console.log(f.concat(g))
// // // let g=a.slice(0,2).reverse();
// // // console.log(f.concat(g));

let x=[1,2,3,4,5,'ravi','hello','hi',6,7,'shatsry',8,9,10];
x.reverse()
x[3]=x[3].split("").reverse().join("").toUpperCase();
x[8]=x[8].split("").reverse().join("").toUpperCase();

console.log(x);