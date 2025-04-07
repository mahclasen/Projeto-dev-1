/* 
    O que precisamos fazer? - quando clicar no botão do personagem na lista temos que 
     marcar o botão como selecionado e mostrar o personagem correspondente

    OBJETIVO 1 - quando clicar no botão do personagem na lista, marcar o botao como selecionado 
        passo 1 - pegar os botões no JS pra poder verificar quando o usuário clicar em cima de um deles
        passo 2 - adicionar a classe "selecionado" no botão que o usuário clicou
        passo 3 - verificar se já existe um botão selecionado, se sim, devemos remover 
        a seleção dele 

    OBJETIVO 2 - quando clicar no botão do personagem mostrar as informações do personagem
        passo 1 - pegar os personagens no JS pra poder mostrar ou esconder ele
        passo 2 - adicionar a classe "selecionado" no personagem que o usuário selecionou
        passo 3 - verificar se já exista um personagem selecionado, se sim, devemos remover 
        a seleção dele 
*/
// OBJETIVO 1 - quando clicar no botão do personagem na lista, marcar o botao como selecionado 
// passo 1 - pegar os botões no JS pra poder verificar quando o usuário clicar em cima de. 

/*console.log(document)*/ //console é a aba do navegador inspecionar, e o log é para imprimir a saida.
const botoes = document.querySelectorAll('.botao'); /*Busque todos os seletores que tenham o .botao la do html */
const personagens = document.querySelectorAll(".personagem");

//OBJETIVO 1 e 2
//passo 2 - adicionar a classe "selecionado" no botão que o usuário clicou.
//passo 1 - pegar os personagens no JS pra poder mostrar ou esconder ele
botoes.forEach((botao, indice) => { /*Para cada item da minha lista de botoes percorre item por item , para criar a posição de cada criamos o (indice) entre ()*/
    //visualizar no navegador console.log(botao);  
    
    botao.addEventListener("click", () => {

        // passo 3 - verificar se já existe um botão selecionado, se sim, devemos remover    a seleção dele 
        const botaoSelecionado = document.querySelector(".botao.selecionado");//Aqui buscamos somente a class que tenha o botao e selecionado la no html.
        botaoSelecionado.classList.remove("selecionado");//Aqui removemos o botao da class selecionada ao clicar em outro botao.

       
        botao.classList.add("selecionado");/*Aqui criamos outra class para clicar e selecionar os botoes do site*/
        // OBJETIVO 2 -passo 3 - verificar se já exista um personagem selecionado, se sim, devemos remover  a seleção dele 
       
        const personagemSelecionado = document.querySelector(".personagem.selecionado");
        personagemSelecionado.classList.remove("selecionado");// Aqui removemos o personagem selecionado ao clicar em outro.

        // OBJETIVO 2 -passo 2 - adicionar a classe "selecionado" no personagem que o usuário selecionou
        personagens[indice].classList.add("selecionado"); // criamos outra class para clicar e selecionar outro personagem
    });
});


