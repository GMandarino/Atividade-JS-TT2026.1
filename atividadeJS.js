/* 
EJCM TT 26.1 - Exercicio JS
Seu trabalho e criar um pequeno programa que deve processar as notas dos alunos, calcular a media da turma e determinar a situacao de 
cada aluno. Para isso preencha o conteudo das funcoes: processarNotas(), calcularMediaNotas(), mostrarSituacaoAluno()

Abaixo ha um template e instrucoes das funcoes para que voces preencham




A funcao processarNotas() ira receber uma String notasString e mostrar um array de numeros notasNumericas

A funcao calcularMediaNotas() ira receber uma String notasString e ira retornar um numero mediaTurma

A funcao mostrarSituacaoAluno() ira receber uma String notasString e ira mostrar no terminal um Object situacaoAluno onde a Key devera 
ser a nota do aluno e o Value devera ser uma String "Aprovado e Acima da media da turma", "Reprovado e Acima da media da turma", 
"Aprovado e Abaixo da media da turma" ou "Reprovado e Abaixo da media da turma". Alunos com nota igual ou maior que 5.0 estarao 
Aprovados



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
    const aprovacao = [];
    const descricao = [];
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
        let situacaoAlunoArray = [];
        for (let i = 0; i < notas.length; i++) {
            situacaoAlunoArray[i] = {[notas[i]] : aprovacao[i]+" e "+descricao[i]+" da media da turma"}
        }
        const situacaoAluno = Object.assign({}, ...situacaoAlunoArray);

    console.log(situacaoAluno);
    }
    

let notasString = "7.5, 8.0, 6.2, 9.5, 4.0";
    mostrarSituacaoAluno(notasString);