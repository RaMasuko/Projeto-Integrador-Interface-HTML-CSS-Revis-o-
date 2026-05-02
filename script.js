function validarNumero() {
//Criação da função validar número
    let numero = document.getElementById("numero").value
    //A variável numero captura o valor do campo número
    let mensagem = document.getElementById("mensagem")
    //A váriavel mensagem captura o elemento da mensagem

    if (numero == "") {
        //Cria uma condição de erro quando nenhum número for inserido
        mensagem.textContent = "Por favor, insira um número."
        //Inserção da frase na mensagem, que será exibida quando a condição for atendida
        mensagem.style.color = "red"
        //Muda a cor da mensagem para vermelho
    }
    else {
        numero = parseInt(numero)
        // Transforma a várivel número em inteiro

        if (numero > 10) {
        //Cria a condição que acontecerá caso o número sela maior que dez
            mensagem.textContent = "O número é maior que 10."
            //Inserção da frase na mensagem, que será exibida quando a condição for atendida
            mensagem.style.color = "green"
            //Muda a cor da mensagem para vermelho
        } 
        else {
            if (numero > 5) {
            //Cria a condição que acontecerá caso o número sela maior que 5 e menor ou igual a 10
                mensagem.textContent = "O número é maior que 5, mas menor ou igual a 10."
                //Inserção da frase na mensagem, que será exibida quando a condição for atendida
                mensagem.style.color = "orange";
                //Muda a cor da mensagem para vermelho
            } 
            else {
            //Criação de uma conção caso nenhuma outra condição for atendida, no caso só acontece se o número for menor ou igual a 5 
                mensagem.textContent = "O número é 5 ou menor."
                //Inserção da frase na mensagem, que será exibida quando nenhuma condição for atendida
                mensagem.style.color = "blue"
                //Muda a cor da mensagem para vermelho
            }
        } 
    } 
}