async function Gerador(event){
    event.preventDefault()
    let dados = await fetch(`https://randomuser.me/api/`).then(Response => Response.json())
    console.log(dados)
    Apresentar(dados)
}

function Apresentar(dados){
    document.getElementById("foto").src = dados.results.picture.medium
    document.getElementById("nome").textContent = dados.results.name.first
    document.getElementById("email").value = 1
    document.getElementById("data").value = 1
    document.getElementById("endereco").value = 1
    document.getElementById("telefone").value = 1
    document.getElementById("senha").value = 1
}