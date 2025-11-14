/* Faça um programa que calcule a seguinte função matemática para uma faixa de valores de 0 à 10, a ser digitada pelo usuário. 
A equação é a seguinte: f(x) = ( 5x + 4 ) / ( 2x + 1). 
Se o valor for negativo ou maior que 10, o sistema deve imprimir uma mensagem dizendo “valor fora da faixa de cálculo permitida”. */

let resposta = document.getElementById('resposta')

function calcularFX(x){
    return ( 5 * x + 4 ) / ( 2 * x + 1)
}

function principal(){
    let fx = 0

    let x = Number(document.getElementById('x').value)

    resposta.innerHTML = ``

    if(x < 0){
        console.log(`Valor negativo! Valor fora da faixa de cálculo permitida. Dijite outro número!`)
        resposta.innerHTML += `Valor negativo! Valor fora da faixa de cálculo permitida. Dijite outro número!`
    }else if(x > 10){
        console.log(`Valor maior que 10! Valor fora da faixa de cálculo permitida. Dijite outro número!`)
        resposta.innerHTML += `Valor maior que 10! Valor fora da faixa de cálculo permitida. Dijite outro número!`
    }else{
        
        fx = calcularFX(x)

        console.log(`Se f(x) = f(${x}) <br><br>`)
        console.log(`O cálculo de f(x) é: f(${x}) = ( 5 . ${x} + 4 ) / ( 2 . ${x} + 1) <br><br>`)
        console.log(`Com seu resultado sendo: ${fx.toFixed(2)} <br><br>`)

        resposta.innerHTML += `Se f(x) = f(${x}) <br><br>`
        resposta.innerHTML += `O cálculo de f(x) é: f(${x}) = ( 5 . ${x} + 4 ) / ( 2 . ${x} + 1) <br><br>`
        resposta.innerHTML += `Com seu resultado sendo: ${fx.toFixed(2)} <br><br>`
    }
}