document.addEventListener("DOMContentLoaded", () => {
  loadTransports();
  loadRoutes();

  const calculateBtn = document.getElementById("calculateBtn");

  calculateBtn.addEventListener("click", () => {
    const transport = document.getElementById("transportSelect").value;
    const routeIndex = document.getElementById("routeSelect").value;

    if (!transport || routeIndex === "") {
      showResult("⚠️ Selecione um transporte e uma rota primeiro!");
      return;
    }

    const route = routesData[routeIndex];
    const factor = emissionFactors[transport];

    const emission = calculateCO2(route.distance, factor);

    // Resultado principal
    showResult(
      `O transporte ${transport} emite aproximadamente ${emission.toFixed(
        2
      )} kg de CO₂ nesta rota.`
    );

    // Comparação completa
    showComparison(route.distance);

    // Gráfico
    drawChart(route.distance);
  });
});
