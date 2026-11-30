import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Vanilla ice cream with olive oil and sea salt: the oil makes it silkier, the salt makes it louder — dessert's best-kept secret.";

// Gate: /output/entry.txt must be UTF-8 text of 1 to 199 characters.
if (line.length < 1 || line.length > 199) {
  throw new Error(`entry is ${line.length} chars, must be 1-199`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
