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

  const X = (T * Xpercent) / 100; // Risk amount
  const Y = X * Yratio; // Reward amount

  let stopLoss = "-";
  let takeProfit = "-";
  let sharesToBuy = "-";
  let totalCost = "-";
  let sharesForFixed = "-";

  if (A && N && X) stopLoss = (A - X / N).toFixed(2);
  if (A && N && Y) takeProfit = (A + Y / N).toFixed(2);
  if (A && B && X) sharesToBuy = (X / Math.abs(A - B)).toFixed(2);
  if (sharesToBuy && A) totalCost = (sharesToBuy * A).toFixed(2);
  if (Z && A) sharesForFixed = (Z / A).toFixed(2);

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
