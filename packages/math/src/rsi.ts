export function calculateRsi(values: readonly number[], period = 14): number[] {
  const length = values.length;

  if (period <= 0) {
    throw new Error("RSI period must be greater than zero");
  }

  if (length <= period) {
    return [];
  }

  const output = new Array<number>(length - period);
  let gainSum = 0;
  let lossSum = 0;

  for (let index = 1; index <= period; index += 1) {
    const delta = values[index]! - values[index - 1]!;
    if (delta >= 0) {
      gainSum += delta;
    } else {
      lossSum -= delta;
    }
  }

  let averageGain = gainSum / period;
  let averageLoss = lossSum / period;
  output[0] = computeRsi(averageGain, averageLoss);

  for (let index = period + 1; index < length; index += 1) {
    const delta = values[index]! - values[index - 1]!;
    const gain = delta > 0 ? delta : 0;
    const loss = delta < 0 ? -delta : 0;

    averageGain = (averageGain * (period - 1) + gain) / period;
    averageLoss = (averageLoss * (period - 1) + loss) / period;
    output[index - period] = computeRsi(averageGain, averageLoss);
  }

  return output;
}

function computeRsi(averageGain: number, averageLoss: number): number {
  if (averageLoss === 0) {
    return 100;
  }

  const relativeStrength = averageGain / averageLoss;
  return 100 - 100 / (1 + relativeStrength);
}
