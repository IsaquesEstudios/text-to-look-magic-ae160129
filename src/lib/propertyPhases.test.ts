import { describe, it, expect } from "vitest";
import { computeSaleResults, computePhaseFee, phaseFromStatus } from "./propertyPhases";

describe("computePhaseFee", () => {
  it("10% de $10.000 = $1.000 embutido no aporte", () => {
    expect(computePhaseFee(10000, "pct", 10)).toBe(1000);
  });
  it("valor fixo", () => {
    expect(computePhaseFee(10000, "usd", 500)).toBe(500);
  });
});

describe("computeSaleResults", () => {
  it("sem taxas: lucro = venda − documentação − comissão − total investido", () => {
    const r = computeSaleResults(
      [{ userId: "a", purchase: 30000, renovation: 10000 }, { userId: "b", purchase: 10000, renovation: 0 }],
      100000, 2000, 5000,
    );
    expect(r.totalInvested).toBe(50000);
    expect(r.profit).toBe(43000);
    expect(r.results[0].pct).toBe(80);
    expect(r.results[0].profit).toBeCloseTo(34400);
  });
  it("aporte de $20.000 com $3.000 de taxas aplica $17.000 no projeto", () => {
    const r = computeSaleResults([{ userId: "m", purchase: 10000, renovation: 10000, fees: 3000 }], 30000, 0, 0);
    expect(r.totalInvested).toBe(17000);
    expect(r.entryFees).toBe(3000);
    expect(r.profit).toBe(13000);
    expect(r.results[0].payout).toBe(30000);
  });
  it("taxa Discovery da venda reduz o lucro", () => {
    const r = computeSaleResults([{ userId: "a", purchase: 10000, renovation: 0 }], 20000, 1000, 1000, 2000);
    expect(r.profit).toBe(6000);
  });
});

describe("participação sobre o custo do projeto", () => {
  it("$44.000 num projeto de $300.000 recebe 14,67% do lucro", () => {
    const r = computeSaleResults([{ userId: "e", purchase: 44000, renovation: 0 }], 400000, 10000, 20000, 0, 300000);
    expect(r.profit).toBe(70000);
    expect(r.results[0].pct).toBeCloseTo(14.667, 2);
    expect(r.results[0].profit).toBeCloseTo(10266.67, 1);
  });
});

describe("phaseFromStatus", () => {
  it("mapeia status para etapa", () => {
    expect(phaseFromStatus("auctioned")).toBe("purchase");
    expect(phaseFromStatus("renovation_in_progress")).toBe("renovation");
    expect(phaseFromStatus("for_sale")).toBe("sale");
  });
});
