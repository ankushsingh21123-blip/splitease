// Pure logic for SplitEase, shared by the page and the tests.
function parseAmount(v) {
  const n = Number(String(v).trim());
  return Number.isFinite(n) && n >= 0 ? Math.round(n * 100) : null;
}
function splitBill({ total, tipPct, people, roundUp }) {
  if (total === null || !Number.isInteger(people) || people < 1 || people > 50 || tipPct < 0 || tipPct > 100) return null;
  const tip = Math.round((total * tipPct) / 100);
  const grand = total + tip;
  let each = Math.floor(grand / people);
  let rem = grand - each * people;
  if (roundUp) { each = Math.ceil(grand / people); rem = 0; }
  const shares = Array.from({ length: people }, (_, i) => each + (i < rem ? 1 : 0));
  return { tip, grand: roundUp ? each * people : grand, shares };
}
function money(cents) { return (cents / 100).toFixed(2); }
if (typeof module !== 'undefined') module.exports = { parseAmount, splitBill, money };
