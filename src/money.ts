export const formatMoney = (amount: number): string => {
  const locale =
    navigator.languages && navigator.languages.length
      ? navigator.languages[0]
      : navigator.language;

  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency: "EUR",
    minimumFractionDigits: 2,
  }).format(amount);
};
