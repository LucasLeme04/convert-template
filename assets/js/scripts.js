// Cotacao de moedas do dia
const USD = 5.34
const EUR = 6.22
const GBP = 7.16

const form = document.querySelector("form")
const amount = document.getElementById("amount")
const currency = document.getElementById("currency")
const footer = document.querySelector("main footer")
const description = document.getElementById("description")
const result = document.getElementById("result")

// Manipulando o input amount para receber apenas números
amount.addEventListener("input", () => {
    // Expressao para pegar apenas texto
    const hasCharactersRegex = /\D+/g
    amount.value = amount.value.replace(hasCharactersRegex, "")

    console.log(amount.value)
})

// Capturando o evento de submit (enviar) do fomrulario
form.onsubmit = (e) => {
    e.preventDefault()
    switch(currency.value) {
        case "USD":
            convertCurrency(amount.value, USD, "US$")
            break
        case "EUR":
            convertCurrency(amount.value, EUR, "€")
            break
        case "GBP":
            convertCurrency(amount.value, GBP, "£")
            break
    }
}

// Funcao para converter a moeda
function convertCurrency(amount, price, symbol) {
    try {
        // Exibindo a cotacao da moeda selecionada
        description.textContent = `${symbol} 1 = ${formatCurrencyBRL(price)}`

        // Calcula o total
        // let total = String(amount * price).replace(".",",")
        let total = amount * price

        // Verifica se o resultado não é um número
        if(isNaN(total)) {
            return alert("Por favor, digite o valor corretamente para converter.")
        }

        // formata o valor total
        total = formatCurrencyBRL(total).replace("R$","")

        // Exibe o resultado total
        result.textContent = `${total} Reais`

        // Aplica a classe que exibe o footer para mostrar o resultado
        footer.classList.add("show-result")
    } catch (error) {
        console.log(error)
        footer.classList.remove("show-result")
        alert("Não foi possível converter. Tente novamente mais tarde.")
    }
}

// Formata a moeda em Real Brasileiro
function formatCurrencyBRL(value) {
    // Transforma value para number, usa o recurso de ajuda do vscode (toLocaleString)
    // Formata pt-BR para moeda 
    return Number(value).toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    })
}

// Aula 80