const riskSlider = document.getElementById("riskPercent");
const rrSlider = document.getElementById("rrRatio");
const riskValue = document.getElementById("riskValue");
const rrValue = document.getElementById("rrValue");

riskSlider.oninput = () => {
  riskValue.textContent = `${riskSlider.value}%`;
};

rrSlider.oninput = () => {
  rrValue.textContent = `${rrSlider.value}x`;
};

function calculate() {
  const T = parseFloat(document.getElementById("totalAccount").value) || 0;
  const Xpercent = parseFloat(document.getElementById("riskPercent").value) || 0;
  const Yratio = parseFloat(document.getElementById("rrRatio").value) || 0;
  const N = parseFloat(document.getElementById("numShares").value) || 0;
  const A = parseFloat(document.getElementById("entryPrice").value) || 0;
  const B = parseFloat(document.getElementById("exitPrice").value) || 0;
  const Z = parseFloat(document.getElementById("fixedSize").value) || 0;

  // Calculated risk and reward values
  const X = (T * Xpercent) / 100;
  const Y = X * Yratio;

  let stopLoss = "-";
  let takeProfit = "-";
  let sharesToBuy = "-";
  let totalCost = "-";
  let sharesForFixed = "-";

  // 1️⃣ Stop Loss: B = (1.0112*A*N - X)/(0.9888*N)
  if (A && N && X)
    stopLoss = ((1.0112 * A * N - X) / (0.9888 * N)).toFixed(2);

  // 2️⃣ Take Profit: B = (1.0112*A*N + Y)/(0.9888*N)
  if (A && N && Y)
    takeProfit = ((1.0112 * A * N + Y) / (0.9888 * N)).toFixed(2);

  // 3️⃣ Shares to Buy: N = X / ((A + A*0.0112) - (B - B*0.0112))
  if (A && B && X)
    sharesToBuy = (
      X /
      ((A + A * 0.0112) - (B - B * 0.0112))
    ).toFixed(2);

  // 4️⃣ Total Cost: (sharesToBuy * A)
  if (sharesToBuy && A)
    totalCost = (sharesToBuy * A).toFixed(2);

  // 5️⃣ Shares for Fixed Trade Size: (Z - Z*0.0112)/A
  if (Z && A)
    sharesForFixed = ((Z - Z * 0.0112) / A).toFixed(2);

  // Display
  document.getElementById("stopLoss").textContent = stopLoss;
  document.getElementById("takeProfit").textContent = takeProfit;
  document.getElementById("sharesToBuy").textContent = sharesToBuy;
  document.getElementById("totalCost").textContent = totalCost;
  document.getElementById("sharesForFixed").textContent = sharesForFixed;
}

function resetFields() {
  document.querySelectorAll("input").forEach((i) => (i.value = ""));
  riskSlider.value = 1;
  rrSlider.value = 1;
  riskValue.textContent = "1%";
  rrValue.textContent = "1x";
  document.querySelectorAll(".results span").forEach((s) => (s.textContent = "-"));
}
