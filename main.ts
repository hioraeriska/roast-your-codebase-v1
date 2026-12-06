import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line roasting a codebase — the test suite that tests nothing.
const PART_A = "All 412 tests in test_suite.py pass because line 3 reads @pytest.mark.skipif(True) ";
const PART_B = "— a 100% green suite with 0% ";
const PART_C = "of anything tested.";

const LINE = PART_A + PART_B + PART_C;

// Output folder: the harness dir when set, else the plain default.
const OUT_DIR =
  process.env.MAKEFUN_OUTPUT_DIR ?? process.env.OUTPUT_DIR ?? "/output";

function saveEntry(line: string, folder: string): void {
  mkdirSync(folder, { recursive: true });
  writeFileSync(join(folder, "entry.txt"), line, "utf8");
}

saveEntry(LINE, OUT_DIR);
