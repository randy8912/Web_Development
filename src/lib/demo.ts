import type { SummaryResponse } from "@/lib/types";

export const DEMO_SUMMARY: SummaryResponse = {
  title: "How CRISPR Gene Editing Works",
  shortSummary: [
    "CRISPR is a bacterial immune system adapted to edit DNA in living cells.",
    "Guide RNA directs the Cas9 enzyme to a specific genetic sequence.",
    "Cas9 cuts the DNA, allowing scientists to disable or replace genes.",
    "The method is faster and cheaper than older gene-editing tools.",
    "Clinical trials are exploring CRISPR for sickle cell disease and other conditions.",
  ],
  keyConcepts: [
    "CRISPR-Cas9",
    "Guide RNA (gRNA)",
    "DNA double-strand break",
    "Homology-directed repair",
    "Off-target effects",
  ],
  beginnerExplanation:
    "Cells store instructions in DNA. CRISPR works like a search-and-cut tool: a guide molecule finds a matching DNA spot, an enzyme (Cas9) makes a cut, and the cell's repair machinery changes the gene. Scientists can turn genes off or insert new instructions.",
  importantClaims: [
    "CRISPR can target specific DNA sequences with high precision in lab settings.",
    "It has already been used in approved therapies for certain blood disorders.",
    "Editing efficiency and safety vary by cell type and delivery method.",
  ],
  practicalTakeaways: [
    "CRISPR is a powerful research tool for studying gene function.",
    "Therapeutic uses are real but still limited to specific diseases today.",
    "Ethical and regulatory questions matter, especially for embryo editing.",
  ],
  caveats: [
    "Off-target edits remain a safety concern and require careful validation.",
    "Lab success does not always translate to safe in-vivo human treatments.",
    "Long-term effects of some edits are still being studied.",
  ],
  friendExplanation:
    "Imagine DNA is a huge instruction manual. CRISPR is like a tiny robot that can jump to one sentence, snip it, and let the cell rewrite that part. That's why scientists are excited — but it's not magic, and getting the edit exactly right every time is still hard.",
};
