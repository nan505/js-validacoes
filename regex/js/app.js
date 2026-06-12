function fnValidarCampos(){

    const campoResultado = document.getElementById('campoResultado')

    const filmeTitulo = document.getElementById('tituloFilme').value.trim().replace(/\s+/g, ' ')
    const filmeTituloOriginal = document.getElementById('tituloOriginal').value.trim().replace(/\s+/g, ' ')

    const anoProducao = parseInt(document.getElementById('anoProducao').value )

    const dataLancamento = document.getElementById('dataLancamento').value
    const dataLancamentoAno = new Date(dataLancamento).getFullYear()

    const duracaoMinutos = document.getElementById('duracaoMinutos').value

    const generoPrincipal = document.getElementById('generoPrincipal').value
    const generosPermitidos = ['Ação', 'Aventura', 'Comédia', 'Drama', 'Ficção Científica', 'Romance', 'Suspense', 'Terror', 'Documentário', 'Animação']

    const subgenero = document.getElementById('subgenero').value
    const subgenerosPermitidos = ['Crime', 'Fantasia', 'Mistério', 'Biografia', 'Musical', 'Guerra', 'Esporte', 'Família', 'Psicológico', 'Super-herói']

    const classificacao = document.getElementById('classificacao').value
    const classificacoesPermitidas = ['Livre', '10', '12', '14', '16', '18']

    const paisOrigem = document.getElementById('paisOrigem').value
    const paisesPermitidos = ['Brasil', 'Estados Unidos', 'Reino Unido', 'França', 'Alemanha', 'Espanha', 'Itália', 'Canadá', 'Argentina', 'Japão', 'Coreia do Sul', 'Índia']

    const idiomaOriginal = document.getElementById('idiomaOriginal').value
    const idiomasPermitidos = ['Português', 'Inglês', 'Espanhol', 'Francês', 'Alemão', 'Italiano', 'Japonês', 'Coreano', 'Mandarim', 'Hindi']

    const nomeDiretor = document.getElementById('diretor').value.trim().replace(/\s+/g, ' ')

    const produtora = document.getElementById('produtora').value.trim().replace(/\s+/g, ' ')

    const distribuidora = document.getElementById('distribuidora').value.trim().replace(/\s+/g, ' ')

    const orcamento = parseFloat(document.getElementById('orcamento').value )

    const receitaBilheteria = parseFloat(document.getElementById('receitaBilheteria').value )

    const notaMedia = parseFloat(document.getElementById('notaMedia').value )

    const status = document.getElementById('status').value
    const statusPermitidos = ['Em Produção', 'Pós-Produção', 'Lançado', 'Cancelado', 'Arquivado']

    const disponibilidadeStreaming = document.getElementById('streaming').value
    const disponibilidadesPermitidas = ['Sim', 'Não']

    const regexNumeros = /^\d+$/
    const regexDataLancamento = /^\d{4}\-(0[1-9]|1[012])\-(0[1-9]|[12][0-9]|3[01])$/
    const regexDuracaoMinutos = /^\d+$/
    const regexNomeDiretor = /^[A-Za-zÀ-ÿ]+(?:\s[A-Za-zÀ-ÿ]+)+$/

    let anoAtual = new Date().getFullYear()

    // 1. Título do Filme
    if(filmeTitulo.length < 1 || filmeTitulo == ""){
        campoResultado.innerText = 
        "O título informado é muito curto."
        fnExibirResultadoVermelho()
        return
    }
    if(filmeTitulo.length > 200){
        campoResultado.innerText = "O título informado é muito longo."
        fnExibirResultadoVermelho()
        return
    }

    // 2. Título Original
    if(filmeTituloOriginal.length < 1 || filmeTituloOriginal == ""){
        campoResultado.innerText = "O título original informado é muito curto."
        fnExibirResultadoVermelho()
        return
    }
    if(filmeTituloOriginal.length > 200){
        campoResultado.innerText = "O título original informado é muito longo."
        fnExibirResultadoVermelho()
        return
    }

    // 3. Ano de Produção
    if(regexNumeros.test(anoProducao) == false || anoProducao <= 1888){
        campoResultado.innerText = "Informe um ano de produção válido."
        fnExibirResultadoVermelho()
        return
    }
    if(anoProducao > anoAtual + 5){
        campoResultado.innerText = 
        "O ano de produção informado não pode ser depois de 5 anos no futuro."
        fnExibirResultadoVermelho()
        return
    }

    // 4. Data de Lançamento
    if(regexDataLancamento.test(dataLancamento.toString() ) == false){
        campoResultado.innerText = "Informe uma data de lançamento válida."
        fnExibirResultadoVermelho()
        return
    }
    if(dataLancamentoAno < anoProducao){
        campoResultado.innerText = "A data de lançamento informada possui um conflito com o ano de produção."
        fnExibirResultadoVermelho()
        return
    }
    if(dataLancamentoAno > anoAtual + 5){
        campoResultado.innerText = "A data de lançamento informada não pode ser depois do que 5 anos no futuro."
        fnExibirResultadoVermelho()
        return
    }

    // 5. Duração (Minutos)
    if(regexDuracaoMinutos.test(duracaoMinutos.toString() ) == false){
        campoResultado.innerText = "Informe uma duração válida."
        fnExibirResultadoVermelho()
        return
    }
    if(duracaoMinutos < 1){
        campoResultado.innerText = "A duração informada é muito curta."
        fnExibirResultadoVermelho()
        return
    }
    if(duracaoMinutos > 600){
        campoResultado.innerText = "A duração informada é muito longa."
        fnExibirResultadoVermelho()
        return
    }

    // 6. Gênero Principal
    if(generosPermitidos.some(
        generos => generos.toLowerCase() == generoPrincipal.toLowerCase() ) == false){
            campoResultado.innerText = "O gênero principal informado é inválido."
            fnExibirResultadoVermelho()
            return
    }

    // 7. Subgênero
    if(subgenerosPermitidos.some(
        subgeneros => subgeneros.toLowerCase() == subgenero.toLowerCase() ) == false){
            campoResultado.innerText = "O subgênero informado é inválido."
            fnExibirResultadoVermelho()
            return
    }
    
    // 8. Classificação Indicativa
    if(classificacoesPermitidas.some(
        classificacoes => classificacoes.toLowerCase() == classificacao.toLowerCase() ) == false){
            campoResultado.innerText = "A classificação indicativa informada é inválida."
            fnExibirResultadoVermelho()
            return
    }

    // 9. País de Origem
    if(paisesPermitidos.some(
        paises => paises.toLowerCase() == paisOrigem.toLowerCase() ) == false
    ){
        campoResultado.innerText = "O país de origem informado é inválido."
        fnExibirResultadoVermelho()
        return
    }

    // 10. Idioma Original
    if(idiomasPermitidos.some(
        idiomas => idiomas.toLowerCase() == idiomaOriginal.toLowerCase() ) == false
    ){
        campoResultado.innerText = "O idioma original informado é inválido."
        fnExibirResultadoVermelho()
        return
    }

    // 11. Diretor
    if(nomeDiretor.length < 2){
        campoResultado.innerText = "O nome completo do diretor deve ser informado."
        fnExibirResultadoVermelho()
        return
    }

    if(nomeDiretor.length > 150){
        campoResultado.innerText = "O nome do diretor informado é muito longo."
        fnExibirResultadoVermelho()
        return
    }

    if(regexNomeDiretor.test(nomeDiretor) == false){
        campoResultado.innerText = "Informe um nome válido para o diretor."
        fnExibirResultadoVermelho()
        return
    }

    // 12. Produtora
    if(produtora.length < 2){
        campoResultado.innerText = "O nome informado da produtora é muito curto."
        fnExibirResultadoVermelho()
        return
    }

    if(produtora.length > 200){
        campoResultado.innerText = "O nome informado da produtora é muito longo."
        fnExibirResultadoVermelho()
        return
    }

    // 13. Distribuidora
    if(distribuidora.length < 2){
        campoResultado.innerText = "O nome informado da distribuidora é muito curto."
        fnExibirResultadoVermelho()
        return
    }

    if(distribuidora.length > 200){
        campoResultado.innerText = "O nome informado da distribuidora é muito longo."
        fnExibirResultadoVermelho()
        return
    }

    // 14. Orçamento
    if(regexNumeros.test(orcamento) == false){
        campoResultado.innerText = "O orçamento informado deve ser um valor numérico válido."
        fnExibirResultadoVermelho()
        return
    }

    if(orcamento <= 0){
        campoResultado.innerText = "O orçamento informado não pode ser menor ou igual a zero."
        fnExibirResultadoVermelho()
        return
    }

    // 15. Receita de Bilheteria
    if(regexNumeros.test(receitaBilheteria) == false){
        campoResultado.innerText = "A receita de bilheteria informada deve ser um valor numérico válido."
        fnExibirResultadoVermelho()
        return
    }

    if(receitaBilheteria < 0){
        campoResultado.innerText = "A receita de bilheteria informada não pode ser menor que zero."
        fnExibirResultadoVermelho()
        return
    }

    // 16. Nota Média
    if(regexNumeros.test(notaMedia) == false){
        campoResultado.innerText = "A nota média informada deve ser um valor numérico válido."
        fnExibirResultadoVermelho()
        return
    }

    if(notaMedia < 0 || notaMedia > 10){
        campoResultado.innerText = "A nota média informada deve ser entre 0 e 10."
        fnExibirResultadoVermelho()
        return
    }

    // 17. Status
    if(statusPermitidos.some(
        s => s.toLowerCase() == status.toLowerCase() ) == false
    ){
        campoResultado.innerText = "O status informado é inválido."
        fnExibirResultadoVermelho()
        return
    }

    // 18. Disponível para Streaming
    if(disponibilidadesPermitidas.some(
        d => d.toLowerCase() == disponibilidadeStreaming.toLowerCase() ) == false 
    ){
        campoResultado.innerText = "A disponibilidade do filme para streaming está inválida."
        fnExibirResultadoVermelho()
        return
    }

    campoResultado.innerText = "O filme foi cadastrado com sucesso!"
    campoResultado.style.color = "green"
}

function fnExibirResultadoVermelho(){
    campoResultado.style.color = "red"
}