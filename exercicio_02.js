// 2 - Faça um programa que o usuário insere a temperatura em graus celsius e obtém a resposta em graus Fahrenheit.  Sabe-se que a equação de conversão é dada por: ºF = ( ºC x (9/5) ) + 32 . 
// Exemplo de teste do sistema: 0ºC vale 32ºF ou, 20 ºC vale 68ºF.

let resposta = document.getElementById('resposta')

function principal(){

    let grausC = Number(document.getElementById('grausC').value)

    let res_conversao_grausC_para_grausF = (grausC * 9 / 5 + 32)

    console.log(`Se o valor em Graus Celsius (°C) é: ${grausC} °C <br><br>`)
    console.log(`A conversão do valor em Graus Celsius (°C) para Graus Fahrenheit (°F) é: ${res_conversao_grausC_para_grausF.toFixed(2)} °F <br><br>`)

    resposta.innerHTML = ``
    resposta.innerHTML += `Se o valor em Graus Celsius (°C) é: ${grausC} °C <br><br>`
    resposta.innerHTML += `O valor em Graus Fahrenheit (°F) é: ${res_conversao_grausC_para_grausF.toFixed(2)} °F <br><br>`
}