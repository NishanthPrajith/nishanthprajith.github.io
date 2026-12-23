export const chartColors = ['#0d1eff', '#7f8cff', '#cfd4ff'];

export const getBarColors = (values: number[]): string[] => {
  const sorted = [...values].sort((a, b) => b - a);

  return values.map((value) => {
    if (value === sorted[0]) {
      return chartColors[0]; // highest
    }

    if (value === sorted[1]) {
      return chartColors[1]; // second highest
    }

    return chartColors[chartColors.length - 1]; // everything else
  });
};
