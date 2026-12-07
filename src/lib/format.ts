export const pln = (n: number) =>
  new Intl.NumberFormat('pl-PL', {
    minimumFractionDigits: Number.isInteger(n) ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(n) + ' zł';
