let anoNasc = document.getElementById("ano")
let btnCalcular  = document.getElementById("calcular")
let resposta = document.querySelector("p#resposta")
const anoAtual = new data().getFullyear();
let idade = 0;

function calcularIdade(anoNasc){
    anoNasc = Number(anoNasc.value);
    if(anoNasc<1900 || isNaN(anoNasc) || anoNasc> anoAtual){
        resposta.innerText = "informe um ano valido"
    }
else{
    idade = anoAtual - anoNasc;
    resposta.innerText = `você tem ${idade} anos.`
}
}
btnCalcular.addEventlistener("clic", function(event){
    event.preventDefault()
    calcularIdade(anoNasc)
})
    

    
