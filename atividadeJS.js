function processarNotas(notasString){
    let notasNumericas = [];
    let count = 0;
    let index = 0;

    // While que converte o notasString em valores float
    while (index < notasString.length) {
        // Usa o substring pulando de 5 em 5 no index para sempre começar no proximo numero que sera convertido
        notasNumericas[count] = parseFloat(notasString.substring(index))
        count ++;
        index += 5;
    }
    
    return notasNumericas;
}

function calcularMediaNotas(notasString){
    let notasNumericas =  processarNotas(notasString);
    let valorTotal = 0;

    //For para conseguir o valor total de todas as notas
    for (let index = 0; index < notasNumericas.length; index++) {
        valorTotal += notasNumericas[index];
    }
    
    // Calculo da media da turma
    mediaTurma = valorTotal/notasNumericas.length;

    return mediaTurma;
}

function mostrarSituacaoAluno(notasString){
    // Chama o processar notas para conseguir os valores numericos passados
    let notasNumericas = processarNotas(notasString);

    // Chama calcular media para conseguir a media da turma
    let mediaTurma = calcularMediaNotas(notasString);
    
    let situacaoAluno = {};

    // For que definira se o aluno ta aprovado ou reprovado e se esta abaixo ou acima da media 
    for (let index = 0; index < notasNumericas.length; index++) {

        // Se tiver aprovado e abaixo da media
        if (notasNumericas[index] >= 5 && notasNumericas[index] < mediaTurma) {
            situacaoAluno[notasNumericas[index]] = "Aprovado e Abaixo da media da turma";
        } 
        // Se tiver aprovado e acima da media
        else if (notasNumericas[index] >= 5 && notasNumericas[index] > mediaTurma) {
            situacaoAluno[notasNumericas[index]] = "Aprovado e Acima da media da turma" ;   
        }
        // Se tiver reprovado e acima da media
        else if (notasNumericas[index] <= 5 && notasNumericas[index] > mediaTurma) {
            situacaoAluno[notasNumericas[index]] = "Reprovado e Acima da media da turma";   
        }
        // Se tiver reprovado e abaixo da media
        else {
            situacaoAluno[notasNumericas[index]] = "Reprovado e Abaixo da media da turma";  
        }
    }

    console.log(situacaoAluno);
}

let notasString = "7.5, 8.0, 6.2, 9.5, 4.0";

mostrarSituacaoAluno(notasString);