console.log("hello world!!!!!!!");

let a=44
let b =42

console.log(a+a)


interface Produto{
    nome:string,
    preco:number,
    emEstoque:boolean
}

const meuProduto:Produto={    
    nome:"camisa",
    preco: 44.99,
    emEstoque:true
}



let preco:number= 44.99
let nome:string="camisa"
let emEstoque:boolean=true  
enum Cor{
    vermelho,
    azul,
    verde
}
let tamanhos:Array<string>=["p","m","g"]
let tupla:[string,string]=["corredor","33"]

function combinação(string:string,tamanho:Array<string>):string{
    return `as ${string} estão disponiveis nos tamanhos ${tamanho}`
}
let nossa = saudar("tobias",88)
console.log(combinação("camisas",tamanhos ))
console.log(nossa)
function saudar(nome:string,idade:number):string{
    let saudacao=`ola ${nome} de ${idade} anos`
    return saudacao
}