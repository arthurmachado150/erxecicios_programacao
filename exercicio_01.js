// 1 - Uma loja de artigos esportivos precisa desenvolver um sistema para cálculo do preço de venda que considere o desconto conforme a quantidade vendida. 
// Para testar a primeira versão do programa, foi pedido para considerar que se o usuário comprar mais de R$ 550.00, ele ganha um desconto de 8% no preço final. 
// Os itens de teste e preços da primeira versão do sistema são do tipo tênis: 
// de vôlei que custa R$ 247.58, de futebol que custa R$ 179.57 e de basquete que custa R$ 260.89, respectivamente. 
// Faça um programa que pergunte ao usuário quantos itens ele deseja comprar de cada produto e apresente o valor final de venda, considerando o possível desconto de 8%.

let resposta = document.getElementById('resposta')

function gerarDesconto(desconto, preco){
    if(preco > 550){
    let totalDesconto = (100 - desconto) / 100
    let precoFinal = preco * totalDesconto
    return precoFinal
    }else{
        return preco
    }
}

function calcularPreco(qtdeVolei, qtdeFutebol, qtdeBasquete){
    let preco = (qtdeVolei * 247.58) + (qtdeFutebol * 179.57) + (qtdeBasquete * 260.89)
    return preco
}

function principal(){
    // entrada de dados
    let desconto = 8

    let qtdeVolei = Number(document.getElementById('qtdeVolei').value)
    let qtdeFutebol = Number(document.getElementById('qtdeFutebol').value)
    let qtdeBasquete = Number(document.getElementById('qtdeBasquete').value)
    // processamento e ou cálculo => chamada de funções
    let valorTotal = calcularPreco(qtdeVolei, qtdeFutebol, qtdeBasquete)
    let valorFinal = gerarDesconto(desconto, valorTotal)
    // saída de dados
    console.log(`O valor final da venda é de: R$ ${valorFinal.toFixed(2)} <br>`)

    resposta.innerHTML = ``
    resposta.innerHTML += `O valor final da venda é de: R$ ${valorFinal.toFixed(2)} <br>`
}
