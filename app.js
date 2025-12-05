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

const element = {
  form: document.querySelector("#dadosCliente"),
}

element.form.addEventListener('submit', (event)=>{
    event.preventDefault();
    console.log(inputCliente.nome.value)
    console.log(inputCliente.cpf.value)
    console.log(InputEndereco.cep.value)
    consultaCEP(InputEndereco.cep.value)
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
    return dadosDoCep
}

