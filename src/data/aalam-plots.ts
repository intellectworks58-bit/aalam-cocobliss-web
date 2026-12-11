export interface AalamPlot {
  plotNo: number;
  totalSqFt: number;
  cent: number;
  remainderSqFt: number;
  decimalCents: number;
  wing: "South Strip" | "West Wing" | "East Wing";
  category: "Standard 10+ Cent" | "Compact 7–9 Cent" | "Corner & Prime 11–15 Cent";
  printedNote?: string;
}

const STANDARD_10_CENT = { totalSqFt: 4425, cent: 10, remainderSqFt: 69 };

// Override rows verified directly against Print_Brcohure_Aalam.pdf Page 10 ("Layout Plan")
const AALAM_OVERRIDES: Record<
  number,
  { totalSqFt: number; cent: number; remainderSqFt: number; note?: string }
> = {
  1: { totalSqFt: 5288, cent: 12, remainderSqFt: 61 },
  9: { totalSqFt: 6628, cent: 15, remainderSqFt: 94 },
  10: { totalSqFt: 4378, cent: 10, remainderSqFt: 22 },
  18: { totalSqFt: 5397, cent: 12, remainderSqFt: 170 },
  19: { totalSqFt: 5067, cent: 11, remainderSqFt: 275 },
  27: { totalSqFt: 4378, cent: 10, remainderSqFt: 22 },
  28: { totalSqFt: 4555, cent: 10, remainderSqFt: 199 },
  36: { totalSqFt: 4378, cent: 10, remainderSqFt: 22 },
  37: { totalSqFt: 4328, cent: 9, remainderSqFt: 408 },
  45: { totalSqFt: 4378, cent: 10, remainderSqFt: 22 },
  46: { totalSqFt: 5701, cent: 13, remainderSqFt: 38 },
  54: { totalSqFt: 4378, cent: 10, remainderSqFt: 22 },
  62: {
    totalSqFt: 5839,
    cent: 10,
    remainderSqFt: 22,
    note: "Brochure prints 5,839 Sq.Ft / 10 Cent 22 Sq.Ft",
  },
  63: {
    totalSqFt: 4378,
    cent: 13,
    remainderSqFt: 176,
    note: "Brochure prints 4,378 Sq.Ft / 13 Cent 176 Sq.Ft",
  },
  64: { totalSqFt: 3950, cent: 9, remainderSqFt: 30 },
  65: { totalSqFt: 3950, cent: 9, remainderSqFt: 30 },
  66: { totalSqFt: 3950, cent: 9, remainderSqFt: 30 },
  67: { totalSqFt: 3950, cent: 9, remainderSqFt: 30 },
  68: { totalSqFt: 3950, cent: 9, remainderSqFt: 30 },
  69: { totalSqFt: 3950, cent: 9, remainderSqFt: 30 },
  70: { totalSqFt: 3903, cent: 8, remainderSqFt: 418 },
  71: { totalSqFt: 4317, cent: 9, remainderSqFt: 397 },
  72: { totalSqFt: 3531, cent: 8, remainderSqFt: 46 },
  73: { totalSqFt: 3731, cent: 8, remainderSqFt: 246 },
  74: { totalSqFt: 3638, cent: 8, remainderSqFt: 153 },
  75: { totalSqFt: 3538, cent: 8, remainderSqFt: 53 },
  76: { totalSqFt: 3444, cent: 7, remainderSqFt: 395 },
  77: { totalSqFt: 3456, cent: 7, remainderSqFt: 407 },
  78: { totalSqFt: 3523, cent: 8, remainderSqFt: 38 },
  79: { totalSqFt: 3703, cent: 8, remainderSqFt: 218 },
  80: { totalSqFt: 3750, cent: 8, remainderSqFt: 265 },
  81: { totalSqFt: 3750, cent: 8, remainderSqFt: 265 },
  82: { totalSqFt: 3750, cent: 8, remainderSqFt: 265 },
  83: { totalSqFt: 3750, cent: 8, remainderSqFt: 265 },
  84: { totalSqFt: 3750, cent: 8, remainderSqFt: 265 },
  85: { totalSqFt: 3750, cent: 8, remainderSqFt: 265 },
  86: { totalSqFt: 5963, cent: 13, remainderSqFt: 300 },
  87: { totalSqFt: 3903, cent: 8, remainderSqFt: 418 },
  88: { totalSqFt: 3950, cent: 9, remainderSqFt: 30 },
  89: { totalSqFt: 3950, cent: 9, remainderSqFt: 30 },
  90: { totalSqFt: 3950, cent: 9, remainderSqFt: 30 },
  91: { totalSqFt: 3950, cent: 9, remainderSqFt: 30 },
  92: { totalSqFt: 3950, cent: 9, remainderSqFt: 30 },
  93: { totalSqFt: 3950, cent: 9, remainderSqFt: 30 },
  94: { totalSqFt: 5115, cent: 11, remainderSqFt: 323 },
  95: { totalSqFt: 4378, cent: 10, remainderSqFt: 22 },
  103: { totalSqFt: 5596, cent: 12, remainderSqFt: 369 },
  104: { totalSqFt: 4378, cent: 10, remainderSqFt: 22 },
  112: { totalSqFt: 4372, cent: 10, remainderSqFt: 16 },
  113: { totalSqFt: 4378, cent: 10, remainderSqFt: 22 },
  121: { totalSqFt: 3899, cent: 8, remainderSqFt: 414 },
  122: { totalSqFt: 4378, cent: 10, remainderSqFt: 22 },
  130: { totalSqFt: 4208, cent: 9, remainderSqFt: 288 },
  131: { totalSqFt: 4378, cent: 10, remainderSqFt: 22 },
  138: { totalSqFt: 5306, cent: 12, remainderSqFt: 79 },
  139: { totalSqFt: 5353, cent: 12, remainderSqFt: 126 },
  140: { totalSqFt: 4378, cent: 10, remainderSqFt: 22 },
  147: { totalSqFt: 3865, cent: 8, remainderSqFt: 380 },
};

function classifyAalamPlot(totalSqFt: number, cent: number): AalamPlot["category"] {
  if (totalSqFt >= 4600 || cent >= 11) return "Corner & Prime 11–15 Cent";
  if (totalSqFt < 4350 || cent < 10) return "Compact 7–9 Cent";
  return "Standard 10+ Cent";
}

function classifyAalamWing(plotNo: number): AalamPlot["wing"] {
  if (plotNo <= 9) return "South Strip";
  if (plotNo <= 78) return "West Wing";
  return "East Wing";
}

export const AALAM_PLOTS: AalamPlot[] = Array.from({ length: 147 }, (_, index) => {
  const plotNo = index + 1;
  const spec = AALAM_OVERRIDES[plotNo] ?? STANDARD_10_CENT;
  return {
    plotNo,
    totalSqFt: spec.totalSqFt,
    cent: spec.cent,
    remainderSqFt: spec.remainderSqFt,
    decimalCents: Number((spec.totalSqFt / 435.6).toFixed(2)),
    wing: classifyAalamWing(plotNo),
    category: classifyAalamPlot(spec.totalSqFt, spec.cent),
    printedNote: spec.note,
  };
});

export const AALAM_RECREATION_PARCELS = [148, 149, 150, 151, 152, 153, 154, 155, 156];
