// Atualiza dropdown de transportes
function loadTransports() {
  const transportSelect = document.getElementById("transportSelect");

  Object.keys(emissionFactors).forEach((transport) => {
    const option = document.createElement("option");
    option.value = transport;
    option.textContent = transport;
    transportSelect.appendChild(option);
  });
}

// Atualiza dropdown de rotas
function loadRoutes() {
  const routeSelect = document.getElementById("routeSelect");

  routesData.forEach((route, index) => {
    const option = document.createElement("option");
    option.value = index;
    option.textContent = `${route.name} (${route.distance} km)`;
    routeSelect.appendChild(option);
  });
}

// Mostrar resultado final
function showResult(message) {
  document.getElementById("resultText").textContent = message;
}

/* -----------------------------
   COMPARAÇÃO ENTRE TRANSPORTES
--------------------------------*/
function showComparison(distance) {
  const comparisonBox = document.getElementById("comparisonBox");
  comparisonBox.innerHTML = "";

  Object.entries(emissionFactors).forEach(([transport, factor]) => {
    const emission = calculateCO2(distance, factor);

    const div = document.createElement("div");
    div.classList.add("compare-item");

    div.innerHTML = `
      <span>${transport}</span>
      <span>${emission.toFixed(2)} kg CO₂</span>
    `;

    comparisonBox.appendChild(div);
  });
}

/* -----------------------------
   GRÁFICO EM CANVAS (BARRAS)
--------------------------------*/
function drawChart(distance) {
  const canvas = document.getElementById("emissionChart");
  const ctx = canvas.getContext("2d");

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  const transports = Object.keys(emissionFactors);
  const emissions = transports.map((t) =>
    calculateCO2(distance, emissionFactors[t])
  );

  const maxValue = Math.max(...emissions);

  const barWidth = 50;
  const gap = 20;
  const baseY = 220;

  transports.forEach((transport, index) => {
    const barHeight = (emissions[index] / maxValue) * 150;

    const x = index * (barWidth + gap) + 30;
    const y = baseY - barHeight;

    // Barra
    ctx.fillStyle = "#2e7d32";
    ctx.fillRect(x, y, barWidth, barHeight);

    // Texto valor
    ctx.fillStyle = "#000";
    ctx.font = "12px Arial";
    ctx.fillText(emissions[index].toFixed(1), x, y - 5);

    // Ícone transporte
    ctx.fillText(transport.split(" ")[0], x + 10, baseY + 20);
  });
}
