const numero = document.getElementById("numero")
const display = document.getElementById("display")
const button = document.getElementById("button")

button.addEventListener("click",() => {
    const ValorRecebido= Number(numero.value)
    const dobro = ValorRecebido * 2

    display.innerText = `O dobro de ${ValorRecebido} e ${dobro}`
})