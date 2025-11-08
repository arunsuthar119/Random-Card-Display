let x=document.getElementById("main")
let arr=["https://i.pinimg.com/236x/4e/54/f6/4e54f62f234acfdedf5f110e2d764f7e.jpg",
"https://i.pinimg.com/236x/95/38/09/95380979d61e37747dc903bd0c9c226e.jpg",
"https://i.pinimg.com/236x/55/1b/70/551b701388c92da221f21eae87d4b6c1.jpg",
"https://i.pinimg.com/236x/46/ad/b3/46adb3d313d18e935d46f45a2be7563d.jpg",
"https://i.pinimg.com/236x/03/c4/05/03c405d9d7250a044ec6381b2a5658f5.jpg",
"https://i.pinimg.com/236x/b6/11/e8/b611e84309d0e00ef5ba2ae24b151e95.jpg",
"https://i.pinimg.com/236x/f5/cd/65/f5cd6594fd5fc4c8674aaad67e07e3ef.jpg",
"https://i.pinimg.com/236x/7e/73/3f/7e733f0b80e2a03664c35affffa0d7bb.jpg",
"https://i.pinimg.com/236x/ee/5d/b3/ee5db3348c6abee90753b70bd6622ee0.jpg",
"https://i.pinimg.com/236x/ee/5d/b3/ee5db3348c6abee90753b70bd6622ee0.jpg"]
let s=""
for(let i=1;i<=65;i++){
    let r =Math.floor(Math.random()*arr.length)
    s+=`<div class="card"><img src =${arr[r]}></div>`
}
x.innerHTML=s;