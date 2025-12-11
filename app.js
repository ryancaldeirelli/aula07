const inputCliente = {
nome: document.querySelector("#nome"),
cpf: document.querySelector("#cpf"),
}

const InputEndereco = {
    cep: document.querySelector("#cep"),
    endereco: document.querySelector("#endereco"),
    numero: document.querySelector("#numero"),
    bairro: document.querySelector("#bairro"),
    complemento: document.querySelector("#complemento"),
    cidade: document.querySelector("#cidade"),
    uf: document.querySelector("#uf"),
}

const InputProduto = {
    nomeProduto: document.querySelector("#produto"),
    quantidade: document.querySelector("#quantidade"),
    valor: document.querySelector("#valor"),
    lista: [],
    somaFinal: 0
}

const element = {
  formEndereco: document.querySelector("#formCliente"),
  formProduto: document.querySelector("#formLista")
}

element.formEndereco.addEventListener('submit', (event)=>{
    event.preventDefault();
    consultaCEP(InputEndereco.cep.value)
})

element.formProduto.addEventListener('submit', (event)=>{
    event.preventDefault();
    let produto = {
        nomeProduto: InputProduto.nomeProduto.value,
        quantidade: InputProduto.quantidade.value,
        valor: InputProduto.valor.value,
    }
    listaProdutos(produto)
})

async function consultaCEP(cep) {
    
    const url = await fetch (`https://viacep.com.br/ws/${cep}/json/`);
    const resposta = await url.json();
    let dadosDoCep = {
        endereco: resposta.logradouro,
        bairro: resposta.bairro,
        complemento: resposta.complemento,
        cidade: resposta.localidade,
        uf: resposta.uf,
    }
    console.log(dadosDoCep)
    // return dadosDoCep
    inserirEndereco(dadosDoCep)
}

function inserirEndereco(dadosDoCep){
    InputEndereco.endereco.value = dadosDoCep.endereco
    InputEndereco.bairro.value = dadosDoCep.bairro
    InputEndereco.complemento.value = dadosDoCep.complemento
    InputEndereco.cidade.value = dadosDoCep.cidade
    InputEndereco.uf.value = dadosDoCep.uf
}

function listaProdutos(item){
InputProduto.lista.push(item)
console.log(InputProduto.lista)
somaLista(InputProduto)
}

function somaLista(itensTotais){
        itensTotais.somaFinal +=  InputProduto.quantidade.value * InputProduto.valor.value
        console.log(itensTotais.somaFinal)
}