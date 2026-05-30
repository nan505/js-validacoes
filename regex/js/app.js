function fnValidarCampos(){

    const filmeTitulo = document.getElementById('tituloFilme').value.trim().replace(/\s+/g, ' ')
    const filmeTituloOriginal = document.getElementById('tituloOriginal').value.trim().replace(/\s+/g, ' ')

    const anoProducao = parseInt(document.getElementById('anoProducao').value )

    const dataLancamento = document.getElementById('dataLancamento').value
    const dataLancamentoAno = new Date(dataLancamento).getFullYear()

    const duracaoMinutos = document.getElementById('duracaoMinutos').value

    const generoPrincipal = document.getElementById('generoPrincipal').value
    const generosPermitidos = ['Ação', 'Aventura', 'Comédia', 'Drama', 'Ficção Científica', 'Romance', 'Suspense', 'Terror', 'Documentário', 'Animação']

    const campoResultado = document.getElementById('campoResultado')

    const regexAnoProducao = /^\d+$/
    const regexDataLancamento = /^\d{4}\-(0[1-9]|1[012])\-(0[1-9]|[12][0-9]|3[01])$/
    const regexDuracaoMinutos = /^\d+$/

    let anoAtual = new Date().getFullYear()

    // 1. Título do Filme
    if(filmeTitulo.length < 1 || filmeTitulo == ""){
        campoResultado.innerText = 
        "O título informado é muito curto."
        return
    }
    if(filmeTitulo.length > 200){
        campoResultado.innerText = "O título informado é muito longo."
        return
    }

    // 2. Título Original
    if(filmeTituloOriginal.length < 1 || filmeTituloOriginal == ""){
        campoResultado.innerText = 
        "O título original informado é muito curto."
        return
    }
    if(filmeTituloOriginal.length > 200){
        campoResultado.innerText = "O título original informado é muito longo."
        return
    }

    // 3. Ano de Produção
    if(regexAnoProducao.test(anoProducao) == false || anoProducao <= 1888){
        campoResultado.innerText = "Informe um ano válido."
        return
    }
    if(anoProducao > anoAtual + 5){
        campoResultado.innerText = 
        "O ano informado não pode ser depois do que 5 anos no futuro."
        return
    }

    // 4. Data de Lançamento
    if(regexDataLancamento.test(dataLancamento.toString() ) == false){
        campoResultado.innerText = "Informe uma data válida."
        return
    }
    if(dataLancamentoAno > anoProducao){
        campoResultado.innerText = "A data informada possui um conflito com o ano de produção."
        return
    }
    if(dataLancamentoAno > anoAtual + 5){
        campoResultado.innerText = "A data informada não pode ser depois do que 5 anos no futuro."
        return
    }

    // 5. Duração (Minutos)
    if(regexDuracaoMinutos.test(duracaoMinutos.toString() ) == false){
        campoResultado.innerText = "Informe uma duração válida."
        return
    }
    if(duracaoMinutos < 1){
        campoResultado.innerText = "A duração informada é muito curta."
        return
    }
    if(duracaoMinutos > 600){
        campoResultado.innerText = "A duração informada é muito longa."
        return
    }

    // 6. Gênero Principal
    if(generosPermitidos.some(
        generos => generos.toLowerCase() == generoPrincipal.toLowerCase() ) == false){
            campoResultado.innerText = "O gênero principal informado é inválido."
            return
        }

    campoResultado.innerText = "O filme foi cadastrado com sucesso!"
    campoResultado.style.color = "green"

    console.log(filmeTitulo)
    console.log(filmeTituloOriginal)
}