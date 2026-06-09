//your JS code here. If required.
const colorSelect = document.querySelector("#colorSelect") ;
const con = document.querySelector("#con")
const selectBtn = document.querySelector(".select")

selectBtn.addEventListener("click" , (e)=>{
e.preventDefault() ;
const option = document.querySelector(`#${colorSelect.value}`) 
colorSelect.removeChild(option)
	
})