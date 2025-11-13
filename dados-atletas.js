let atletas = [
  {
    nome: "Alice",
    sobrenome: "Silva",
    idade: 28,
    peso: 62.5,
    altura: 1.68,
    notas: [8.5, 7.0, 9.2, 6.8, 10.0]
  },
  {
    nome: "Bruno",
    sobrenome: "Santos",
    idade: 35,
    peso: 85.0,
    altura: 1.82,
    notas: [5.5, 6.0, 7.5, 4.0, 8.0]
  },
  {
    nome: "Carla",
    sobrenome: "Oliveira",
    idade: 22,
    peso: 55.3,
    altura: 1.60,
    notas: [9.8, 10.0, 9.5, 9.0, 8.7]
  },
  {
    nome: "Daniel",
    sobrenome: "Pereira",
    idade: 41,
    peso: 92.1,
    altura: 1.75,
    notas: [7.2, 8.8, 6.5, 7.9, 5.0]
  },
  {
    nome: "Eduarda",
    sobrenome: "Rodrigues",
    idade: 19,
    peso: 58.0,
    altura: 1.70,
    notas: [6.1, 7.7, 8.3, 5.9, 9.1]
  },
  {
    nome: "Felipe",
    sobrenome: "Almeida",
    idade: 50,
    peso: 78.4,
    altura: 1.79,
    notas: [4.5, 5.2, 6.9, 7.1, 8.6]
  },
  {
    nome: "Gabriela",
    sobrenome: "Martins",
    idade: 29,
    peso: 60.9,
    altura: 1.65,
    notas: [10.0, 9.4, 8.9, 7.8, 9.6]
  },
  {
    nome: "Henrique",
    sobrenome: "Gomes",
    idade: 33,
    peso: 88.7,
    altura: 1.85,
    notas: [5.0, 6.7, 7.3, 8.1, 9.9]
  },
  {
    nome: "Isabela",
    sobrenome: "Fernandes",
    idade: 25,
    peso: 53.6,
    altura: 1.58,
    notas: [7.4, 8.2, 9.3, 6.6, 5.8]
  },
  {
    nome: "João",
    sobrenome: "Lima",
    idade: 45,
    peso: 95.8,
    altura: 1.88,
    notas: [6.3, 7.6, 5.1, 8.4, 9.7]
  }
];

function calculaMediaValida(atleta){
    atletas.forEach(function(atleta){
        const notasOrdenadas = atleta.notas.sort((a, b) => a-b);
        const notasValidas = notasOrdenadas.slice(1, 4);
        atleta.notasValidas = notasValidas;
        const soma = atleta.notasValidas.reduce(function (total, nota){
            return total + nota;
        }, 0)
        atleta.media = soma / atleta.notasValidas.length;
    });
    return atletas;
}
function calculaIMC(atleta){
    atletas.forEach(function(atleta){
        const imc = atleta.peso / (atleta.altura * atleta.altura);
        atleta.imc = imc;
    });
    return atletas;
}

function calculaCategoria(atleta){
    atletas.forEach(function(atleta){
        if (atleta.idade > 8 && atleta.idade < 11) {
            atleta.categoria = "Infantil";
        } else if (atleta.idade > 11 && atleta.idade < 14) {
            atleta.categoria = "Juvenil";
        } else if (atleta.idade > 13 && atleta.idade < 16) {
            atleta.categoria = "Intermediário";
        } else if (atleta.idade > 15 && atleta.idade < 31) {
            atleta.categoria = "Adulto";
        } else atleta.categoria = "Sem categoria"
    });
    return atletas;
}

function obtemNomeAtleta(atleta){
    atletas.forEach(function(atleta){
        return console.log(`${atleta.nome} ${atleta.sobrenome}`);
    })
}

function obtemIdadeAtleta(atleta){
    atletas.forEach(function(atleta){
        return console.log(`${atleta.idade}`);
    })
}

function obtemPesoAtleta(atleta){
    atletas.forEach(function(atleta){
        return console.log(`${atleta.peso}`);
    })
}

function obtemMediaValida(atletas){
    atletas.forEach(function(atleta){
        return console.log(`${atleta.media}`);
    });
}

function obtemIMC(atletas){
    atletas.forEach(function(atleta){
        return console.log(`${atleta.imc}`);
    });
}

function obtemCategoria(atletas){
    atletas.forEach(function(atleta){
        return console.log(`${atleta.categoria}`);
    });
}

calculaMediaValida(atletas);
calculaIMC(atletas);
calculaCategoria(atletas);
obtemNomeAtleta(atletas);
obtemIdadeAtleta(atletas);
obtemPesoAtleta(atletas);
obtemMediaValida(atletas);
obtemIMC(atletas);
obtemCategoria(atletas);

console.log("---Relatório dos Atletas---");

atletas.forEach(function (atleta) {
    console.log(`Nome: ${atleta.nome} ${atleta.sobrenome}`);
    console.log(`Idade: ${atleta.idade}`);
    console.log(`Peso: ${atleta.peso}`);
    console.log(`Altura: ${atleta.altura}`);
    console.log(`Notas Obtidas: ${atleta.notas}`);
    console.log(`Categoria: ${atleta.categoria}`);
    console.log(`IMC: ${atleta.imc}`);
    console.log(`Média Válida: ${atleta.media}`);
    console.log("----------")
});