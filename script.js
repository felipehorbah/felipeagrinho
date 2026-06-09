
const botao = document.getElementById("btnSaibaMais");

botao.addEventListener("click", () => {
    document
        .getElementById("sobre")
        .scrollIntoView({
            behavior: "smooth"
        });
});

const formulario = document.getElementById("formContato");
const resultado = document.getElementById("resultado");

formulario.addEventListener("submit", (evento) => {

    evento.preventDefault();

    const nome = document.getElementById("nome").value;

    resultado.textContent =
        `Obrigado pelo contato, ${nome}! Sua mensagem foi enviada com sucesso.`;

    resultado.style.color = "green";

    formulario.reset();
});