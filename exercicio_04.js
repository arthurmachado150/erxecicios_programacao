// 4 - Faça um sistema para identificar se uma pessoa pode votar em função da sua idade. 
// O algoritmo deve ler o nome da pessoa e sua idade e escrever na tela se ela pode votar ou não na eleição, junto com o seu nome. As regras em relação ao processo de votação são: 
// para pessoas com idade de 18 até 70 anos de idade (inclusive) o voto é obrigatório; para pessoas com idade de 16 e menores que 18 anos, ou maiores de 70 anos, o voto é facultativo.

let resposta = document.getElementById('resposta')

function verificarIdade(idade_voto){

    if(idade_voto >= 18 && idade_voto < 70){
        return 'Obrigatório'
    }else if(idade_voto >= 16 && idade_voto <= 17){
        return 'Facultativo'
    }else if(idade_voto > 70){
        return 'Facultativo'
    }

}

function principal(){

    let nome = document.getElementById('nome').value
    let idade_voto = Number(document.getElementById('idade_voto').value)
    let resultado = verificarIdade(idade_voto)

    console.log(`Seu voto é: ${resultado} <br><br>`)

    resposta.innerHTML = ``
    resposta.innerHTML += `Seu nome é: ${nome} <br><br>`
    resposta.innerHTML += `Você tem: ${idade_voto} anos <br><br>`
    resposta.innerHTML += `E seu voto é: ${resultado} <br><br>`

}