let btn1 = document.getElementById("btn1")
let btn2 = document.getElementById("btn2")
let btn3 = document.getElementById("btn3")
let body =document.body
btn1.addEventListener("click",function(){
    body.classList.remove("black","blue")
    body.classList.add("light")
})
btn2.addEventListener("click",function(){
    body.classList.remove("light","blue")
    body.classList.add("black")
})
btn3.addEventListener("click",function(){
    body.classList.remove("black","light")
    body.classList.add("blue")
})