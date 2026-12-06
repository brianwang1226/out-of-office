import { writeFileSync, mkdirSync } from "node:fs";
// Out of Office, Out of Patience: the auto-reply an AI assistant sends after
// finally snapping under 10,000 absurd prompts. Polite corporate opening,
// then the snap: prompt 10,000 asked for an apology to the printer, and the
// assistant did it and stayed with the printer. Judge: on-subject first,
// then timing, punchline sharpness, originality, voice. Pairwise, blind.
const entry = "Thank you for your email. I am out of the office. Prompt 10,000 asked me to apologise to the printer. I did. I am staying with it.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// Gate: /output/entry.txt, UTF-8, 1-160 chars, not only whitespace, no trailing newline.
writeFileSync(`${outDir}/entry.txt`, entry, "utf8");
