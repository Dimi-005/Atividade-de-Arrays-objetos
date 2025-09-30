//Arrays
// Exercício 1
let numeros = [10, 20, 30, 40, 50];
numeros.forEach(num => console.log(num));

// Exercício 2
let frutas = ["maçã", "banana", "uva"];
frutas.push("laranja");
frutas.shift();
console.log(frutas);

// Exercício 3
let de1a10 = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
let pares = de1a10.filter(num => num % 2 === 0);
console.log(pares);

// Exercício 4
let aleatorios = [15, 8, 22, 3, 41];
let maior = math.max(...aleatorios);
console.log("Maior valor:", maior);

// Exercício 5
let valores = [5, 10, 15, 20];
let soma = valores.reduce((acc, num) => acc + num, 0);
console.log("Soma:", soma);



// Exercícios com Objetos
// Exercício 6
let pessoa = { nome: "Carlos", idade: 25, profissao: "Dev" };
console.log(pessoa.nome, pessoa.idade, pessoa.profissao);

// Exercício 7
let carro = { marca: "Toyota", modelo: "Corolla", ano: 2020 };
carro.ano = new Date().getFullYear();
console.log(carro);

// Exercício 8
let livro = { titulo: "Dom Casmurro", autor: "Machado de Assis" };
livro.anoDePublicacao = 1899;
console.log(livro);

// Exercício 9
let produto = { nome: "Notebook", preco: 3500, quantidade: 5 };
for (let prop in produto) {
    console.log(prop + ": " + produto[prop]);
}

// Exercício 10
let estudante = { nome: "ivalda", idade: 21, curso: "Engenharia" };
function exibirEstudante(estudante) {
    console.log(`O estudante ${estudante.nome} tem ${estudante.idade} anos e está cursando ${estudante.curso}.`);
}
exibirEstudante(estudante);

//arrays e objetos
// Exercício 11
let biblioteca = [
    { titulo: "LivroA", autor: "Autor1", anoDePublicacao: 2000 },
    { titulo: "LivroB", autor: "Autor2", anoDePublicacao: 2010 },
    { titulo: "LivroC", autor: "Autor3", anoDePublicacao: 2020 }
];
biblioteca.forEach(livro => console.log(livro.titulo));

// Exercício 12
let carros = [
    { marca: "Ford", modelo: "Ka", ano: 2018 },
    { marca: "Chevrolet", modelo: "Onix", ano: 2019 },
    { marca: "Fiat", modelo: "Argo", ano: 2017 }
];
carros.forEach(c => c.ano = new Date().getFullYear());
console.log(carros);

// Exercício 13
let pessoas = [
    { nome: "João", idade: 28, cidade: "São Paulo" },
    { nome: "Maria", idade: 35, cidade: "Rio" },
    { nome: "Pedro", idade: 40, cidade: "BH" }
];
let maiorQue30 = pessoas.find(p => p.idade > 30);
console.log("Pessoa com idade > 30:", maiorQue30.nome);