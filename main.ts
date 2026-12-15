import { mkdirSync, writeFileSync } from "node:fs";

// One spreadsheet formula that gives back the reconciliation hour: count
// the IDs in list A that never appear in list B, with no helper column,
// no sorting, and no eyeballing rows one by one. SUMPRODUCT, ISNA and
// MATCH exist in both Google Sheets and every Excel of the last decade.
const entry = [
  "How many orders never shipped?",
  "Formula (Google Sheets / Excel):",
  "=SUMPRODUCT(--ISNA(MATCH(A2:A5,B2:B4,0)))",
  "",
  "Example:",
  "Orders A2:A5 | Shipped B2:B4 | Result",
  "1001         | 1002          | 2",
  "1002         | 1004          |",
  "1003         | 1005          |",
  "1004         |               |",
  "Missing: 1001 and 1003.",
  "",
  "When to use: Reconcile two ID lists and count what is in the first list but absent from the second, without sorting or eyeballing rows. Extend both ranges to your real data.",
  "",
  "Error checklist:",
  "- IDs must be the same type: text \"1001\" will not match number 1001.",
  "- Trailing spaces break matches; clean IDs with TRIM first.",
  "- A duplicated missing ID counts once per row in column A.",
  "- Blank rows in A count as missing; do not pad the range past your data.",
].join("\n");

if (entry.length < 1 || entry.length > 1000) {
  throw new Error(`entry must be 1-1000 characters, got ${entry.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(entry);
