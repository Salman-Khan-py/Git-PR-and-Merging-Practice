const arr = [4,5,2,3,7,6,1,10,9,8]

console.log(arr.sort())

console.log(arr.sort((z,x)=>{
    return x-z;
}))

console.log(arr.sort((a,p)=>{
    return a-p;
}))

const result = arr.sort((t,y)=>{
    let output = t-y;
    
})
console.log(result)

const obj = [
    {name:"khan", age:20},
    {name:"Gul khan", age:30},
    {name:"Shah khan", age:40},
    {name:"Ghazi khan", age:50},
    {name:"Wali khan", age:60}
]

console.log(obj.sort((z,x)=>{
    return x.age-z.age;
}))
