const fruits=["banana","apple","orange","mango"]
fruits.forEach(function(value,index){
    console.log(value)
})
fruits.forEach((e,i)=>{
    console.log(e,"",i)
})
let new_fruits=fruits.map((value)=>{
    console.log(value)
    return value+"fruits"
})
console.log(new_fruits)
let fruits_a=fruits.filter((value)=>{
    if(value.startsWith('a')){
        return value
    }
})
console.log(fruits_a)