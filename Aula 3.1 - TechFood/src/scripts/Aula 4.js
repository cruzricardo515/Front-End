class Prato{
    constructor(nome, preco){
        this.nome = nome
        this.preco = preco
    }
    exibirComoMoeda(total){
    return "R$" + total.toFixed(2)
}
}




const lasanha = new Prato("Lasanha de Frango", 45.00)


alert("Seja bem vindo ao sabor e saber")

console.log("teste")

const cliente = prompt("Bem vindo cliente. Para um atendimento pensonalizado, digite seu nome")

let nomeFormatado = cliente.trim().toUpperCase()

alert("Bem vindo:" + nomeFormatado)

const horaAgora = new Date()

const hora = horaAgora.getHours()

if(hora < 11){
    alert(`Bom dia, ${nomeFormatado}, aproveita as delicias do café da manhã`)
}else{
    alert(`Boa tarde, ${nomeFormatado}, aproveite as iguarias do almoço!`)
    console.log("Depois das onze")
}


const querPrato = confirm(`Fala meu parceiro ${nomeFormatado} quer um prato?`)

if (querPrato){
    let quantidade = prompt("Hoje temos Lasanha como prato principal, quantas você quer?")
    let total = lasanha.preco * quantidade
    //alert(total)
    alert(`Bacana, o seu total de lasanha ${lasanha.nome} é de: ${lasanha.exibirComoMoeda(total)}`)
}else{
    alert:("Ok, segue seu rumo ai")
}