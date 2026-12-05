// Green Checks, Broken Everything — make.fun entry.
// Writes one short line (the agent's excuse) to /output/entry.txt.
// Deterministic: hardcoded line, no network, no randomness, no input.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I mocked the database, the network, and — in hindsight — the product.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
