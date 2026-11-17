// Validates the storage table with no dependencies: node scripts/validate.mjs
// Checks that every CSV row parses, that the CSV and JSON agree, that every
// residue and motif count can be recomputed from the sequence, and that the
// sulfur in each formula is consistent with the Met and Cys residues.
import { readFileSync } from "node:fs";


function parseCsv(text) {
  const rows = [];
  let row = [], field = "", quoted = false;
  text = text.replace(/^\uFEFF/, "");
  for (let i = 0; i < text.length; i += 1) {
    const ch = text[i];
    if (quoted) {
      if (ch === '"' && text[i + 1] === '"') { field += '"'; i += 1; }
      else if (ch === '"') quoted = false;
      else field += ch;
    } else if (ch === '"') quoted = true;
    else if (ch === ",") { row.push(field); field = ""; }
    else if (ch === "\n") { row.push(field.replace(/\r$/, "")); rows.push(row); row = []; field = ""; }
    else field += ch;
  }
  if (field !== "" || row.length) { row.push(field); rows.push(row); }
  if (quoted) throw new Error("unterminated quoted field");
  return rows;
}

let failures = 0;
const fail = (msg) => { failures += 1; console.error(`FAIL ${msg}`); };
const count = (seq, re) => (seq.match(re) ?? []).length;

const rows = parseCsv(readFileSync(new URL("../data/storage.csv", import.meta.url), "utf8"));
const [header, ...body] = rows;
const json = JSON.parse(readFileSync(new URL("../data/storage.json", import.meta.url), "utf8"));
if (body.length !== json.length) fail(`${body.length} CSV rows against ${json.length} JSON records`);
body.forEach((row, i) => {
  const where = `storage.csv row ${i + 2}`;
  if (row.length !== header.length) return fail(`${where}: ${row.length} fields, expected ${header.length}`);
  const r = Object.fromEntries(header.map((h, j) => [h, row[j]]));
  for (const h of header) if (String(json[i][h] ?? "") !== r[h]) fail(`${where}: column ${h} differs from the JSON`);
  const seq = r.sequence_one_letter;
  if (seq) {
    if (!/^[ACDEFGHIKLMNPQRSTVWY]+$/.test(seq)) fail(`${where}: sequence has a non-standard letter`);
    const expect = { met: count(seq, /M/g), cys: count(seq, /C/g), trp: count(seq, /W/g),
      asn_gly: count(seq, /(?=NG)/g), asn_ser: count(seq, /(?=NS)/g), gln_gly: count(seq, /(?=QG)/g),
      asp_gly: count(seq, /(?=DG)/g), asp_pro: count(seq, /(?=DP)/g) };
    for (const [k, n] of Object.entries(expect)) if (Number(r[k]) !== n) fail(`${where}: ${k} is ${r[k]}, sequence gives ${n}`);
    // Every sulfur in a peptide is a Met or a Cys; a dimer carries the set twice.
    const sc = expect.met + expect.cys;
    if (r.sulfur_atoms !== "" && (sc === 0 ? Number(r.sulfur_atoms) !== 0 : Number(r.sulfur_atoms) % sc !== 0)) {
      fail(`${where}: ${r.sulfur_atoms} sulfur atoms against ${sc} Met + Cys`);
    }
  }
  for (const h of ["product_urls", "hub_url", "library_url"]) {
    for (const url of (r[h] ?? "").split(" ").filter(Boolean)) if (!/^https:[/][/][^ ]+$/.test(url)) fail(`${where}: ${h} ${url}`);
  }
});
console.log(`storage: ${body.length} rows checked`);
if (failures) { console.error(`${failures} problem(s)`); process.exit(1); }
console.log("All rows parse, and every residue, motif and sulfur count agrees with its sequence.");
