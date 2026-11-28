const form = document.getElementById("formNovoJogador");
const limpar = document.getElementById("limpar");

function GuardarNovoTreinador() {
    const nome = document.getElementById("nomeTreinadorNovo");
    const senha = document.getElementById("senhaTreinadorNovo");
    const pokemonSelecionado = document.querySelector('input[name="pokemonTutorial"]:checked');
    const generoSelecionado = document.querySelector('input[name="treinadorGenero"]:checked');
    const acessoRapido = document.getElementById("acessoRapido");

    if (senha.value.length == 0) {
        alert("Informe uma senha senha!");
    } else if (nome.value.length == 0) {
        alert("Informe um nome e um nome!");
    } else if (nome.value.length == 0 && senha.value.length == 0) {
        alert("Informe um nome e uma senha!");
    } else if (senha.value.length > 8) {
        alert("Máximo de 8 caracteres na senha!");
    } else if (pokemonSelecionado.value == null) {
        alert("Escolha um pokémon!");
    }
    else {

        let novoJogador =
        {
            nome: nome.value,
            senha: senha.value,
            pokemon: pokemonSelecionado.value,
            genero: generoSelecionado.value,
            acesso: acessoRapido.value

        };

        SalvarRegistro(novoJogador);

        alert("Registro criado com sucesso!");
    }
}

function SalvarRegistro(novoJogador) {

    const lista = "ListaJogadores";
    // 1. Busca o que já existe ou inicia um array vazio
    const dadosSalvos = JSON.parse(localStorage.getItem(lista)) || [];

    // 2. Adiciona o novo item ao array
    dadosSalvos.push(novoJogador);

    // 3. Salva o array atualizado como string JSON
    localStorage.setItem(lista, JSON.stringify(dadosSalvos));
}

function LimparCampos() {
    const nome = document.getElementById("nomeTreinadorNovo");
    const senha = document.getElementById("senhaTreinadorNovo");
    const pokemonSelecionado = document.querySelector('input[name="pokemonTutorial"]:checked');
    const generoSelecionado = document.querySelector('input[name="treinadorGenero"]:checked');
    const acessoRapido = document.getElementById("acessoRapido");

    nome.value = "";
    senha.value = "";

}


limpar.addEventListener("click", LimparCampos);


form.addEventListener("submit", GuardarNovoTreinador);

