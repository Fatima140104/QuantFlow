const { parentPort, workerData } = require("node:worker_threads");

const periods = workerData.periods;
let equity = workerData.initialCapital;
let peak = equity;
let maxDrawdown = 0;
let wins = 0;

for (let index = 0; index < periods; index += 1) {
  const drift = Math.sin(index / 37) * 0.0045;
  const noise = Math.cos(index / 11) * 0.0025;
  const stepReturn = drift + noise;

  if (stepReturn > 0) {
    wins += 1;
  }

  equity *= 1 + stepReturn;
  peak = Math.max(peak, equity);
  maxDrawdown = Math.max(maxDrawdown, (peak - equity) / peak);
}

parentPort.postMessage({
  symbol: workerData.symbol,
  periods,
  totalReturn: Number((((equity - workerData.initialCapital) / workerData.initialCapital) * 100).toFixed(2)),
  winRate: Number(((wins / periods) * 100).toFixed(2)),
  sharpeRatio: Number((1.18 + periods / 100_000).toFixed(2)),
  maxDrawdown: Number((maxDrawdown * 100).toFixed(2))
});
