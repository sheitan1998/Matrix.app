export function formatPercent(value, digits = 1) {
  const number = Number(value) || 0;
  if (number >= 99.9) return "> 99,9 %";
  if (number > 0 && number < 0.1) return "< 0,1 %";
  if (number <= 0) return "0 %";
  return `${number.toLocaleString("fr-FR", {
    minimumFractionDigits: 1,
    maximumFractionDigits: digits,
  })} %`;
}

export function formatRateRange(values) {
  const numbers = (values || []).map(Number).filter(Number.isFinite);
  if (!numbers.length) return "0 %";
  const min = Math.floor(Math.min(...numbers));
  const max = Math.ceil(Math.max(...numbers));
  return `${min} - ${max} %`;
}

export function formatQuantity(value) {
  const number = Number(value) || 0;
  if (number > 0 && number < 0.01) return "< 0,01";
  return number.toLocaleString("fr-FR", { maximumFractionDigits: 2 });
}

export function formatNumber(value, digits = 1) {
  return (Number(value) || 0).toLocaleString("fr-FR", {
    maximumFractionDigits: digits,
  });
}