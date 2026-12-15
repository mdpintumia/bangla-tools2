// করের ও বিদ্যুতের হার: অর্থ আইন ২০২৬ ও BERC জুন ২০২৬ ট্যারিফ (হালনাগাদ: ডিসেম্বর ২০২৬)
export const THRESHOLDS = { general: 400000, woman: 450000, disabled: 525000, freedom: 550000 };
const SLABS = [[300000, 0.10], [400000, 0.15], [500000, 0.20], [2000000, 0.25], [Infinity, 0.30]];

export function salaryTaxable(salary) {
  const exempt = Math.min(salary / 3, 500000);
  return { exempt, taxable: salary - exempt };
}

export function incomeTax(taxable, threshold = 400000, opts = {}) {
  const { investment = 0, firstTime = false } = opts;
  let rest = Math.max(taxable - threshold, 0);
  let slabTax = 0;
  const rows = [];
  for (const [size, rate] of SLABS) {
    if (rest <= 0) break;
    const part = Math.min(rest, size);
    rows.push({ part, rate, tax: part * rate });
    slabTax += part * rate;
    rest -= part;
  }
  const above = taxable > threshold;
  const rebate = above ? Math.max(Math.min(taxable * 0.03, investment * 0.10, 750000), 0) : 0;
  const afterRebate = Math.max(slabTax - rebate, 0);
  const minTax = above ? (firstTime ? 1000 : 5000) : 0;
  const tax = above ? Math.max(afterRebate, minTax) : 0;
  return { slabTax, rows, rebate, minTax, tax, minApplied: above && afterRebate < minTax };
}

const ELEC_SLABS = [[75, 5.26], [125, 8.5], [100, 9.1], [100, 9.62], [200, 15.01], [Infinity, 17.35]];

export function elecBill(units, load = 1) {
  const rows = [];
  let energy = 0;
  if (units <= 50) {
    energy = units * 4.63;
    rows.push({ from: 1, to: units, units, rate: 4.63, amount: energy, lifeline: true });
  } else {
    let rest = units, start = 0;
    for (const [size, rate] of ELEC_SLABS) {
      if (rest <= 0) break;
      const part = Math.min(rest, size);
      rows.push({ from: start + 1, to: start + part, units: part, rate, amount: part * rate });
      energy += part * rate;
      rest -= part;
      start += part;
    }
  }
  const demand = 42 * load;
  const vat = (energy + demand) * 0.05;
  return { rows, energy, demand, vat, total: energy + demand + vat };
}
