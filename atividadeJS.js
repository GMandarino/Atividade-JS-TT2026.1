/* 
EJCM TT 26.1 - Exercicio JS

Exemplo: para let notasString = "7.5, 8.0, 6.2, 9.5, 4.0";
o console deve mostrar { '7.5': 'Aprovado e Acima da media da turma', '8.0': 'Aprovado e Acima da media da turma', '6.2': 'Aprovado e 
Abaixo da media da turma', '9.5': 'Aprovado e Acima da media da turma', '4.0': 'Reprovado e Abaixo da media da turma' }
*/



function processarNotas(notasString){
    const numsString = notasString.split(", ");
    const notasFloat = []
    for (let i = 0; i < numsString.length; i++) {
        notasFloat[i] = parseFloat(numsString[i]);
    }
    const notasNumericas = notasFloat;
    return notasNumericas;
}

function calcularMediaNotas(notasString){
    let notas = processarNotas(notasString);
    let total = 0;
    for (let i = 0; i < notas.length; i++) {
        total = total + notas[i];
    }
    const mediaTurma = total/notas.length;
    return mediaTurma;
}

function mostrarSituacaoAluno(notasString){
    let notas = processarNotas(notasString);
    const media = calcularMediaNotas(notasString);
    const aprovacao = [];    //String para saber se a nota de index i está aprovada ou reprovada
    const descricao = [];    //Analogicamente se está acima/abaixo ou exatamente na média
    for (let i = 0; i < notas.length; i++) {
        if(notas[i] < 5.0){
            aprovacao[i] = "Reprovado";
        } else {
            aprovacao[i] = "Aprovado";
        }
        if(notas[i] > media){
            descricao[i] = "Acima";
        } else if(notas[i] < media) {
            descricao[i] = "Abaixo";
        } else {
            descricao[i] = "Com a nota";
        }
    }
        let situacaoAlunoArray = [];    //Array de objects para dividir cada index com a sua respectiva descrição
        for (let i = 0; i < notas.length; i++) {
            situacaoAlunoArray[i] = {[notas[i]] : aprovacao[i]+" e "+descricao[i]+" da media da turma"}
        }
        const situacaoAluno = Object.assign({}, ...situacaoAlunoArray);    //Concatenação de todos os arrays de objects

    console.log(situacaoAluno);
    }
    

let notasString = "7.5, 8.0, 6.2, 9.5, 4.0";

    mostrarSituacaoAluno(notasString);
