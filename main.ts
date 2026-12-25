// Writes the toaster excuse to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
const line = "I didn't burn your toast; I sent it on a five-minute Bali vacation and it returned tanned, crisp, and emotionally unavailable.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n");
