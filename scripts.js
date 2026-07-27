/*1)Variável: pedaço de memória que guarda um valor, 
ex: let nome = "cairo jorge"; let idade  18anos;
2)Objeto : é uma estrutura para guardar varios dados de uma vez só
let pessoa = {
nome = cairo jorge
3) Funções: são pedaços de código que executa quando são chamados
4)Array: uma caixa que guarda objetos
5)Lógica de programação:é a base para o desenvolvimento de programas de computador,
consistindo na organização e sequência de passos para resolver um problema
6)Passo a passo para realizar uma tarefa. ex:
O que vamos fazer
7)forEach: pega os itens do meu array de forma automatica, assim eu posso decidir
 oq fazer com cada um

1)Colocar os produtos na tela
    [x] Saber quem são os produtos
    [x] Onde colocar os produtos
    [x] colcar os produtos na tela
    [] estilizar os produtos 
2)Filtrar por categoria
    [x] quem são os botões para selecionar a categoria
    [x] quando um dos botões foram clicados
    [x] qual botão foi clicado
    [x] filtrar os produtos daquela categoria
    [x] mostrar na tela, Somente os produtos filtrados 
3)Filtrar por nome
    [x] quem é o input
    [x] Quando digitou algo no input
    [x] O que foi digitado
    [x] Filtrar de acordo com o que foi digitado
    [x] Deixar os produtos fitrados na tela  

html-> document
css -> style
js -> script
querSelector-> Seleciona algo
*/
let produtos = [
    {
        id: 1,
        nome: "iPhone 15 Pro",
        categoria: "smartphones",
        preco: 7999,
        precoOriginal: 8999,
        desconto: 11,
        imagem: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=400"
        ,
        descricao: "Smartphone Apple com câmera avançada"
    },
    {
        id: 2,
        nome: "MacBook Air M2",
        categoria: "laptops",
        preco: 8999,
        precoOriginal: 10999,
        desconto: 18,
        imagem: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400",
        descricao: "Notebook Apple ultrafino e potente"
    },
    {
        id: 3,
        nome: "AirPods Pro",
        categoria: "headphones",
        preco: 1899,
        precoOriginal: 2299,
        desconto: 17,
        imagem: "https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?w=400",
        descricao: "Fones sem fio com cancelamento de ruído"
    },
    {
        id: 4,
        nome: "Samsung Galaxy S24",
        categoria: "smartphones",
        preco: 5499,
        precoOriginal: 6299,
        desconto: 13,
        imagem: "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=400",
        descricao: "Smartphone Samsung com tela AMOLED"
    },
    {
        id: 5,
        nome: "Apple Watch Series 9",
        categoria: "smartwatch",
        preco: 3299,
        precoOriginal: 3799,
        desconto: 13,
        imagem: "https://images.unsplash.com/photo-1434494878577-86c23bcb06b9?w=400",
        descricao: "Relógio inteligente com monitoramento"
    },
    {
        id: 6,
        nome: "Teclado Mecânico",
        categoria: "accessories",
        preco: 499,
        precoOriginal: null,
        desconto: null,
        imagem: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400"
        ,
        descricao: "Teclado mecânico RGB para gamers"
    },
    {
        id: 7,
        nome: "Sony WH-1000XM5",
        categoria: "headphones",
        preco: 2499,
        precoOriginal: 2999,
        desconto: 17,
        imagem: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=400",
        descricao: "Fone com cancelamento de ruído"
    },
    {
        id: 8,
        nome: "Dell XPS 13",
        categoria: "laptops",
        preco: 7999,
        precoOriginal: null,
        desconto: null,
        imagem: "https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?w=400",
        descricao: "Notebook Windows premium"
    }
];
//array
let containerProdutos = document.querySelector(".produtos-container");
let inputPesquisa = document.querySelector(".input-pesquisa")
let textoInput = ""
let todosBotoes = document.querySelectorAll(".botao-categorias")
let categoria = "todos"


function mostrarProdutos() {
    let htmlProdutos = ""


    produtos.forEach(prd => {
        //if->(se)
        //include -> verifica se dois textos batem
        if (prd.nome.toLocaleLowerCase().includes(textoInput.toLocaleLowerCase())) {

            if (prd.categoria === categoria || categoria === "todos") {
                // == -> comparando dois valores
                // || -> ou


                htmlProdutos = htmlProdutos + ` 
        <div class="cartao-produto" classe="imagem-produto">
        <img src="${prd.imagem}">
         <div class="info-produto">
                <h3 class="nome-produto">${prd.nome}</h3>
                <p class="descricao-produto">${prd.descricao}</p>
                <p class="preco-produto">R$ ${prd.preco}</p>
                <button class="botao-produto">Ver Detalhes</button>
                </div>
            </div>`


            }
        }
    })

    containerProdutos.innerHTML = htmlProdutos
    //innerHTML: Coloca oq eu quiser no html
}
mostrarProdutos()

function pesquisa() {
    textoInput = inputPesquisa.value

    mostrarProdutos()
}

inputPesquisa.addEventListener("input", pesquisa)
//Criei uma variável para guardar o input
//fiquei de olho no input para saber quando ele foi usado, Curioso-> ADDEVENTLISTENER(OUVINTE DE EVENTOS)
// eu guardei o que foi digitado na váriavel

todosBotoes.forEach(botao => {

    botao.addEventListener("click", function () {
        categoria = botao.getAttribute("data-categoria")
        //getAttribute -> permite que eu pegue o valor do data-category

        todosBotoes.forEach(b => b.classList.remove("ativo"))

        botao.classList.add("ativo")
        mostrarProdutos()
    })
})