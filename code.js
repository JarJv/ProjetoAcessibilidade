//Manutenção fonte
const aumBtn = document.getElementById("plusTxtBtn")
const dimBtn = document.getElementById("minusTxtBtn")
let tamanho = 100
let qtdeTamanho = 10

aumBtn.addEventListener("click", ()=>{
    tamanho = tamanho + qtdeTamanho
    document.body.style.fontSize = tamanho + "%"
})

dimBtn.addEventListener("click", ()=>{
    tamanho = tamanho - qtdeTamanho
    document.body.style.fontSize = tamanho + "%"
})

//Visão monocromática
const monoBtn = document.getElementById("monoBtn")

monoBtn.addEventListener("click", ()=>{
    document.body.classList.toggle("blackNWhite")
})

//Visão autocontraste
const constrasteBtn = document.getElementById("contrasteBtn")

constrasteBtn.addEventListener("click", ()=>{
    document.body.classList.toggle("contraste")
})