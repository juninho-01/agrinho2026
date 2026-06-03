function calcularEconomia() {
    // Captura o valor digitado pelo usuário no campo de input
    const hectares = document.getElementById('hectares').value;
    const resultadoDiv = document.getElementById('resultado');

    // Validação simples para garantir que o usuário digitou um número válido
    if (hectares === "" || hectares <= 0) {
        resultadoDiv.innerHTML = "❌ Por favor, insira uma quantidade válida de hectares.";
        resultadoDiv.style.color = "red";
        return;
    }

    // Estimativa teórica: economia média de 15.000 litros de água por hectare/mês com gotejamento eficiente
    const economiaPorHectare = 15000;
    const economiaTotal = hectares * economiaPorHectare;

    // Formata o número para o padrão brasileiro (ex: 75.000)
    const economiaFormatada = economiaTotal.toLocaleString('pt-BR');

    // Exibe o resultado na tela de forma amigável
    resultadoDiv.innerHTML = `🌱 Ao adotar tecnologias sustentáveis, sua propriedade de ${hectares} hectares pode economizar cerca de <strong>${economiaFormatada} litros</strong> de água por mês!`;
    resultadoDiv.style.color = "#1b4d3e";
}