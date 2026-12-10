// Lists every unresolved [CONFIRM: ...] marker in the case study data.
// Exit code 1 while any are left, so it can gate a release (it is not part of CI).
import { caseStudies, CONFIRM_PATTERN } from "../src/data/caseStudies.js";

const open = [];
const walk = (value, path) => {
  if (typeof value === "string") {
    (value.match(CONFIRM_PATTERN) || []).forEach((m) => open.push(`${path}: ${m}`));
  } else if (Array.isArray(value)) {
    value.forEach((v, i) => walk(v, `${path}[${i}]`));
  } else if (value && typeof value === "object") {
    Object.entries(value).forEach(([k, v]) => walk(v, `${path}.${k}`));
  }
};
walk(caseStudies, "caseStudies");
open.forEach((l) => console.log(l));
console.log(`\n${open.length} open [CONFIRM] marker(s)`);
process.exit(open.length ? 1 : 0);
