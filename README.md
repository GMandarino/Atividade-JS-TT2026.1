# EJCM TT 26.1 — Exercício JavaScript

Atividade prática desenvolvida durante um **processo seletivo externo da EJCM**, com o objetivo de avaliar conhecimentos de **JavaScript, manipulação de dados, funções e lógica de programação**.

## Sobre o desafio

O desafio consiste em desenvolver um pequeno programa capaz de processar as notas de uma turma, calcular sua média e determinar a situação de cada aluno.

A entrada é fornecida como uma `String` contendo as notas separadas por vírgulas.

## Funcionalidades

### `processarNotas()`

Recebe uma `String` contendo as notas e retorna um array com os valores convertidos para números.

### `calcularMediaNotas()`

Recebe a string de notas e calcula a média da turma.

A função retorna um número correspondente à média das notas.

### `mostrarSituacaoAluno()`

Recebe a string de notas e apresenta no terminal um objeto contendo a situação de cada aluno.

## Exemplo

Para:

```javascript
let notasString = "7.5, 8.0, 6.2, 9.5, 4.0";
```

O resultado esperado é:

```javascript
{
  '7.5': 'Aprovado e Acima da media da turma',
  '8.0': 'Aprovado e Acima da media da turma',
  '6.2': 'Aprovado e Abaixo da media da turma',
  '9.5': 'Aprovado e Acima da media da turma',
  '4.0': 'Reprovado e Abaixo da media da turma'
}
```

## Tecnologias

* JavaScript
* Node.js
* Git

## Contexto

Este projeto foi desenvolvido como uma **atividade técnica durante um processo seletivo externo da EJCM**.

O desafio teve como foco avaliar a capacidade de resolver um problema utilizando JavaScript, trabalhando com processamento de dados e implementação de regras de negócio.

