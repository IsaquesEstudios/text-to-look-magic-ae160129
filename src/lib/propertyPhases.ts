export type Phase = "purchase" | "renovation" | "sale";

export function phaseFromStatus(status: string | null | undefined): Phase {
  if (status === "renovation_in_progress") return "renovation";
  if (status === "for_sale" || status === "under_contract" || status === "sold") return "sale";
  return "purchase";
}

/** Taxa Discovery de uma etapa: % sobre o aporte ou valor fixo. Fica embutida no aporte. */
export function computePhaseFee(amount: number, mode: "pct" | "usd", value: number) {
  const v = Math.max(value || 0, 0);
  const fee = mode === "pct" ? (amount * v) / 100 : v;
  return Math.round(fee * 100) / 100;
}

export interface InvestorTotals {
  userId: string;
  /** aporte bruto na compra (debitado do saldo) */
  purchase: number;
  /** aporte bruto na reforma (debitado do saldo) */
  renovation: number;
  /** taxas Discovery embutidas nos aportes de compra + reforma */
  fees?: number;
}

export interface InvestorResult extends InvestorTotals {
  total: number;
  net: number;
  pct: number;
  profit: number;
  payout: number;
  roiPct: number;
}

/**
 * Aporte líquido = aporte − taxa Discovery (embutida).
 * Lucro = venda − documentação − comissão − taxa Discovery da venda − total líquido aplicado.
 * Lucro dividido pelo % de cada um no total líquido; ROI sobre o que o investidor aportou.
 */
export function computeSaleResults(
  investors: InvestorTotals[],
  saleValue: number,
  docCost: number,
  brokerCommission: number,
  saleDiscoveryFee = 0,
  projectCost = 0,
) {
  const netOf = (i: InvestorTotals) => i.purchase + i.renovation - (i.fees ?? 0);
  const totalInvested = investors.reduce((a, i) => a + netOf(i), 0);
  const totalGross = investors.reduce((a, i) => a + i.purchase + i.renovation, 0);
  const entryFees = totalGross - totalInvested;
  const netSale = saleValue - docCost - brokerCommission - saleDiscoveryFee;
  // Base do projeto: custo real (compra + reforma) ou o total aplicado, o que for maior.
  const base = Math.max(projectCost || 0, totalInvested);
  const profit = netSale - base;
  const results: InvestorResult[] = investors.map((i) => {
    const total = i.purchase + i.renovation;
    const net = netOf(i);
    const share = base > 0 ? net / base : 0;
    const p = profit * share;
    const payout = net + p;
    return { ...i, total, net, pct: share * 100, profit: p, payout, roiPct: total > 0 ? ((payout - total) / total) * 100 : 0 };
  });
  return { totalInvested, projectBase: base, totalGross, entryFees, netSale, profit, results };
}
