// 5 - Faça um programa que leia 3 números e identifique quais destes números digitados são divisíveis por 5 e 7 ao mesmo tempo (divisão inteira). 
// O conjunto dos números de teste, considera os seguintes números: 14, 35 e 70.

let resposta = document.getElementById('resposta')

function principal(){
    let num1 = Number(document.getElementById('num1').value)

    let num2 = Number(document.getElementById('num2').value)

    let num3 = Number(document.getElementById('num3').value)

    resposta.innerHTML = ``
    
    if((num1 % 5 === 0) && (num1 % 7 === 0)){
        console.log(`O número ${num1} é divisível por 5 e 7 ao mesmo tempo <br><br>`)
        resposta.innerHTML += `O número ${num1} é divisível por 5 e 7 ao mesmo tempo <br><br>`
    }else{
        console.log(`O número ${num1} não é divisível por 5 e 7 ao mesmo tempo <br><br>`)
        resposta.innerHTML += `O número ${num1} não é divisível por 5 e 7 ao mesmo tempo <br><br>`
    }
    if((num2 % 5 === 0) && (num2 % 7 === 0)){
        console.log(`O número ${num2} é divisível por 5 e 7 ao mesmo tempo <br><br>`)
        resposta.innerHTML += `O número ${num2} é divisível por 5 e 7 ao mesmo tempo <br><br>`
    }else{
        console.log(`O número ${num2} não é divisível por 5 e 7 ao mesmo tempo <br><br>`)
        resposta.innerHTML += `O número ${num2} não é divisível por 5 e 7 ao mesmo tempo <br><br>`
    }
    if((num3 % 5 === 0) && (num3 % 7 === 0)){
        console.log(`O número ${num3} é divisível por 5 e 7 ao mesmo tempo <br><br>`)
        resposta.innerHTML += `O número ${num3} é divisível por 5 e 7 ao mesmo tempo <br><br>`
    }else{
        console.log(`O número ${num3} não é divisível por 5 e 7 ao mesmo tempo <br><br>`)
        resposta.innerHTML += `O número ${num3} não é divisível por 5 e 7 ao mesmo tempo <br><br>`
    }
}