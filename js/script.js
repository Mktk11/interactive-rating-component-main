const botoes = document.querySelectorAll(".div__button--avaliacao");
let conteudoPrincipal = document.querySelector(".main__section--principal") 
const enviar = document.getElementById("main__section--enviar");
const resposta = document.getElementById("main__section--principal")

let valorSelecionado = 0

function avaliBotoes(num){
    valorSelecionado = num
    for(let i=1;i<=5;i++){
        let botaoParaLimpar = document.getElementById("botao"+i)
        let submitSelecionado = document.getElementById("main__section--enviar");
        submitSelecionado.style.backgroundColor = ""
        submitSelecionado.style.color = ""
        botaoParaLimpar.style.backgroundColor = ""
        botaoParaLimpar.style.color = ""
    }
    let botaoSelecionado = document.getElementById("botao"+num)
    botaoSelecionado.style.backgroundColor = "#FFF"
    botaoSelecionado.style.color = "black"


}
function avaliaResultado(){
    if(valorSelecionado!=0){
        let submitSelecionado = document.getElementById("main__section--enviar");
        submitSelecionado.style.backgroundColor = "#FFF"
        submitSelecionado.style.color = "black"
    }
    else{
        submitSelecionado.style.backgroundColor = ""
        submitSelecionado.style.color = ""
    }
}
function mostraResultado(){
    if(valorSelecionado!=0){
        conteudoPrincipal.innerHTML = ""
        let telaAgradecimento = `
        <section id="section--principal">
            <img style="margin:auto auto;" src="images/illustration-thank-you.svg" alt="Obrigado">
            <div class="nota-exibida">
                <p>
                    You selected ${valorSelecionado} out of 5
                </p>
            </div>
            <h1>Thank you!</h1>
            <p>
                We appreciate you taking the time to give a rating. If you ever need more support, 
                don’t hesitate to get in touch!
            </p>
        </section>
        `
        
        conteudoPrincipal.innerHTML = telaAgradecimento
    }    
}