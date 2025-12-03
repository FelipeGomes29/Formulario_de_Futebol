// Espera o formulário ser carregado
document.addEventListener("DOMContentLoaded", () => {
    const form = document.querySelector("form");

    form.addEventListener("submit", (event) => {
        event.preventDefault(); // Impede o envio real (não recarrega a página)

        // Pega os valores digitados
        const nome = document.getElementById("fname").value;
        const data = document.getElementById("fdate").value;

        // Exibe os dados em um alerta
        alert(`Nome: ${nome}\nData: ${data}`);

        // Também pode mostrar no console (para testes)
        console.log(`Nome: ${nome}, Data: ${data}`);
    });
});
