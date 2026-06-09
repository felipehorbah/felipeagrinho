const formulario = document.getElementById("formulario");
const resultado = document.getElementById("resultado");

formulario.addEventListener("submit", (event) => {

  event.preventDefault();

  const pesoInicial =
    Number(document.getElementById("pesoInicial").value);

  const pesoAtual =
    Number(document.getElementById("pesoAtual").value);

  const dias =
    Number(document.getElementById("dias").value);

  const precoArroba =
    Number(document.getElementById("precoKg").value);

  const ganhoPeso = pesoAtual - pesoInicial;

  const gmd = ganhoPeso / dias;

  const arrobas = pesoAtual / 15;

  const valorAnimal = arrobas * precoArroba;

  resultado.style.display = "block";

  resultado.innerHTML = `
    <h2>Resultado</h2>

    <p><strong>Ganho Total:</strong>
    ${ganhoPeso.toFixed(2)} kg</p>

    <p><strong>GMD:</strong>
    ${gmd.toFixed(2)} kg/dia</p>

    <p><strong>Arrobas:</strong>
    ${arrobas.toFixed(2)} @</p>

    <p><strong>Valor Estimado:</strong>
    R$ ${valorAnimal.toFixed(2)}</p>
  `;
});