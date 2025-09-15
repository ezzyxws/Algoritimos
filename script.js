// Controle da aventura do vilão
let botoes = document.querySelectorAll(".btn-proximo");

for (let i = 0; i < botoes.length; i++) {
    botoes[i].addEventListener("click", function() {
        let atual = document.querySelector(".ativo");
        let proximoId = "passo-" + this.getAttribute("data-proximo");

        atual.classList.remove("ativo");
        document.getElementById(proximoId).classList.add("ativo");
    });
}
