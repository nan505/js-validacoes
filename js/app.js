function fnValidarCampo(){

    const campoNome = document.getElementById('txtNome')

    const nomeCompleto = campoNome.value.trim().replace(/\s+/g, ' ')
    const nomeCompletoSplit = nomeCompleto.split(" ")

    const campoResultado = document.getElementById('resultado')

    const regexNomeCompleto = /^[A-Za-zÀ-ÿ]+(?:\s[A-Za-zÀ-ÿ]+)+$/

    // .trim() remove os espaços no início e fim do texto

    // .length conta quantos caracteres o texto possui

    function fnExibirVermelho(){
        campoNome.style.borderColor = "red"
        campoResultado.style.color = "red"
    }

    if(nomeCompleto.length <= 4){
        fnExibirVermelho()
        campoResultado.innerText = "O nome informado é muito curto."
        // Nesse contexto, o return é o responsável por "travar" o sistema e obrigar o usuário a digitar corretamente
        return
    }

    if(nomeCompleto.length >= 150){
        fnExibirVermelho()
        campoResultado.innerText = "O nome informado é muito longo."
        return
    }

    if(nomeCompletoSplit.length <= 1){
        fnExibirVermelho()
        campoResultado.innerText = "Informe seu nome completo."
        return
    }

    // Regex

    if(regexNomeCompleto.test(nomeCompleto) == false){
        fnExibirVermelho()
        campoResultado.innerText = "O nome deve conter apenas letras."
        return
    }

    campoResultado.innerText = "Sucesso!"
    campoResultado.style.color = "green"
    alert("Você digitou seu nome corretamente, " + nomeCompleto + "!")
}

function fnReset(){
    document.getElementById('txtNome').style.borderColor = 'black'
}