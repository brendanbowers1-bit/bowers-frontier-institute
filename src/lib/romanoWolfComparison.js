/** Published multiplicity counts only. Do not recompute p-values. */

export const ROMANO_WOLF_COMPARISON = {
  paperOnly: true,
  notATradingEdge: true,
  note: "Pinned from published lab ledgers. Conservative site Holm/BH stay 0 unless a discovery p-value is published on a scored row. Romano–Wolf is transcribed, never recomputed.",
  rows: [
    {
      family: "Discovery (Rounds 1–10)",
      sourcePr: 23,
      sourcePrUrl: "https://github.com/brendanbowers1-bit/bfi-finance-lab/pull/23",
      m: 21,
      holm5: 9,
      bh5: 12,
      rw5: null,
      rwScored: null,
    },
    {
      family: "Calibration (Rounds 1–10)",
      sourcePr: 23,
      sourcePrUrl: "https://github.com/brendanbowers1-bit/bfi-finance-lab/pull/23",
      m: 27,
      holm5: 4,
      bh5: 6,
      rw5: null,
      rwScored: null,
    },
    {
      family: "Expanded discovery",
      sourcePr: 29,
      sourcePrUrl: "https://github.com/brendanbowers1-bit/bfi-finance-lab/pull/29",
      m: 45,
      holm5: 17,
      bh5: 29,
      rw5: 16,
      rwScored: 44,
    },
    {
      family: "Expanded calibration (Kupiec)",
      sourcePr: 29,
      sourcePrUrl: "https://github.com/brendanbowers1-bit/bfi-finance-lab/pull/29",
      m: 45,
      holm5: 5,
      bh5: 9,
      rw5: 1,
      rwScored: 15,
    },
    {
      family: "Academic Family A (over-hedging OOS)",
      sourcePr: 30,
      sourcePrUrl: "https://github.com/brendanbowers1-bit/bfi-finance-lab/pull/30",
      m: 6,
      holm5: 0,
      bh5: 0,
      rw5: null,
      rwScored: null,
    },
    {
      family: "Academic Family B (literature challenges)",
      sourcePr: 30,
      sourcePrUrl: "https://github.com/brendanbowers1-bit/bfi-finance-lab/pull/30",
      m: 16,
      holm5: 1,
      bh5: 1,
      rw5: null,
      rwScored: null,
    },
  ],
};

export function formatRwCell(value) {
  return value == null ? "not computed" : String(value);
}
