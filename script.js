const botaoModoescuro = document.querySelector("#btn-modo-escuro")

botaoModoescuro.addEventListener("click", function(){
    
    const cartao = document.querySelector("#card")
    cartao.style.backgroundColor = 'black'

    const nome = document.querySelector("#nome")
    nome.style.color = "white"

    const bio = document.querySelector(#bio)
    bio.style.color = "white"
})

const botaoModoClaro = document.querySelector("#btn-modo-claro")

botaoModoClaro.addEventListener("click", function(){
    
    const cartao = document.querySelector("#card")
    cartao.style,backgroundColor= "white"

    const nome = document.querySelector("#nome")
    nome.style.color = "blue"

    const bio = document.querySelector("#bio")
    bio.style.color = "gray"


})

    const btnTraduzir = document.querySelector("#btn-traduzir")
    const btnOriginal = document.querySelector("#btn-original")

btnTraduzir.addEventListener("click", function(){

    const cargo = document.querySelector("#cargo")
    const bio = document.querySelector("#bio")

    cargo.textContent="Web prorgrammer"
    bio.textContent = "Passione about websites and neuroscience"
})

