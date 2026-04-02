// EXERCICIO 1

alert("Seja bem vindo ao meu Exercicio 4")

console.log("teste")

const cliente = prompt("Bem vindo cliente. Para um atendimento pensonalizado, digite seu primeiro nome")
const sobrenome = prompt("Sobrenome")


let nomeFormatado = cliente.concat(" ", sobrenome)

alert("Bem vindo:" + nomeFormatado)

alert(`o seu nome possui ${nomeFormatado.length} Caracteristicas`)


//EXERCICIO 2

//const cliente = (prompt("Opa, beleza? queria saber qual foi o valor total da sua compra?"))
//const pessoas = (prompt("e a quantidade de pessoas na sua mesa"))

//let somaCompra = cliente / pessoas

//alert(`Cada um da sua mesa vai precisar pagar um total de: R$ ${somaCompra}`)


//EXERCICIO 3
//let valorCompra = Number(prompt("Digite o valor da compra:"));

//let cupom = prompt('Você possui cupom? Digite "sim" ou "nao":');

//if (valorCompra > 150 || cupom.toLowerCase() === "sim") {
   // console.log("Frete Grátis Liberado");
//} else {
   // console.log("Frete Pago");
//}