const form = document.getElementById("Entrar");
const nomeDigitado = document.getElementById("nomeDigitado");
const senhaDigitada = document.getElementById("senhaDigitada");

function CarregarJogador() {

    const lista = "ListaJogadores";
    const listaAtualizada = JSON.parse(localStorage.getItem(lista)) || [];

    listaAtualizada.forEach((jogador) => {
        if ((jogador.nome == nomeDigitado.value) && (jogador.senha == senhaDigitada.value)) {
            alert("Entrou!");
        }
    });


}

form.addEventListener("submit", CarregarJogador);


