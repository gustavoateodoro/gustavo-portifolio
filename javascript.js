// =========================
// FORMULÁRIO
// =========================

const formulario = document.getElementById("formContato");

if (formulario) {

    formulario.addEventListener("submit", function(event) {

        // Impede envio real
        event.preventDefault();

        // Campos
        const nome = document.getElementById("nome").value.trim();

        const email = document.getElementById("email").value.trim();

        const mensagem = document.getElementById("mensagem").value.trim();

        const resultado = document.getElementById("resultado");

        // Verifica campos vazios
        if (nome === "" || email === "" || mensagem === "") {

            resultado.innerText = "Preencha todos os campos.";

            resultado.style.color = "red";

            return;
        }

        // Verifica e-mail
        if (!email.includes("@")) {

            resultado.innerText = "Digite um e-mail válido.";

            resultado.style.color = "red";

            return;
        }

        // Sucesso
        resultado.innerText = "Mensagem enviada com sucesso!";

        resultado.style.color = "green";

        // Limpa formulário
        formulario.reset();

    });

}