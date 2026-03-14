const mainImage=document.getElementById("mainImage")
const gallery=document.querySelectorAll(".gallery img")
gallery.forEach(img=>{
img.addEventListener("click",()=>{
mainImage.src=img.src
})
})
const stars=document.querySelectorAll(".star")
stars.forEach((star,index)=>{
star.addEventListener("click",()=>{
stars.forEach((s,i)=>{
if(i<=index){
s.classList.add("active")
}else{
s.classList.remove("active")
}
})
})
})
const input=document.getElementById("commentInput")
const btn=document.getElementById("commentBtn")
const list=document.getElementById("commentList")
btn.addEventListener("click",()=>{
const text=input.value.trim()
if(text==="") return
const comment=document.createElement("div")
comment.classList.add("comment")
const avatar=document.createElement("div")
avatar.classList.add("avatar")
avatar.textContent="U"
const message=document.createElement("div")
message.textContent=text
comment.appendChild(avatar)
comment.appendChild(message)
list.prepend(comment)
input.value=""
})