# Lyophilised Peptide Storage Reference

> This repository is research done by **[Volta Peptides](https://voltapeptides.com/)**. The storage conditions below are the ones printed on each product page in the **[Volta Peptides catalogue](https://voltapeptides.com/catalog)**, joined to the sequence chemistry that explains them.

A per-compound reference for keeping research peptides intact in storage: the temperature, light and moisture conditions for the sealed, lyophilised material, and the residues and motifs in each sequence that decide how it degrades. It covers 71 compounds across every composition group in the catalogue, in CSV and JSON.

| File | Rows | One row per |
|---|---|---|
| [`data/storage.csv`](data/storage.csv) / [`.json`](data/storage.json) | 71 | Catalogue compound, with every fill linked |

This is about material in storage. It does not cover preparing solutions, and nothing here describes use in people or animals.

## The short version

1. **Cold.** 68 of the 71 compounds are stored at **-20 °C** as lyophilised powder. The exceptions are a glycoprotein held at 2 to 8 °C and two multi-component solutions held at 2 to 8 °C that must not freeze.
2. **Dark.** Light drives photo-oxidation of tryptophan, tyrosine and methionine, and of the copper centre in copper peptides. Keep vials in their carton or in an opaque box.
3. **Dry.** A lyophilised cake is hygroscopic. Let a cold vial reach room temperature before opening it, or water condenses on the powder, and close it promptly.
4. **Thaw once.** Each freeze-thaw cycle is a chance for condensation and, for anything already in solution, for aggregation at the ice interface. Dividing stock into single-use aliquots at receipt means each portion is thawed once.
5. **Transit is not storage.** Lyophilised peptides tolerate room temperature for shipping and short-term holding. That is a statement about days, not months.

## What degrades a peptide, residue by residue

| Pathway | Where it happens | Column | What slows it |
|---|---|---|---|
| Oxidation | Met (to the sulfoxide, +16 Da), Cys (to disulfides and sulfonic acids), Trp | `met`, `cys`, `trp`, `sulfur_atoms` | Cold, dark, a sealed vial, minimal headspace |
| Deamidation | Asn followed by Gly (fastest) or Ser; Gln followed by Gly (slower) | `asn_gly`, `asn_ser`, `gln_gly` | Dry storage; it needs water and is fastest above neutral pH |
| Isomerisation | Asp followed by Gly, through a succinimide intermediate | `asp_gly` | Dry storage |
| Backbone cleavage | Asp followed by Pro, under acidic conditions | `asp_pro` | Avoiding prolonged acidic exposure |
| Pyroglutamate | An N-terminal Gln cyclising (-17 Da) | `n_terminal_gln` | Cold |

Every count in those columns is computed from the one-letter sequence and is re-checked by `node scripts/validate.mjs`, which also confirms that the sulfur in each formula equals the Met plus Cys residues (or a whole multiple of them, for a dimer). A peptide with **no sulfur in its formula has no Met and no Cys**, which is the quickest way to rule out the commonest oxidation pathway for a compound whose sequence carries modifications.

## Selected compounds

| Compound | Residues | Met | Cys | Trp | Motifs worth watching | Volta Peptides |
|---|---|---|---|---|---|---|
| BPC-157 | 15 | 0 | 0 | 0 | none of the five | [5mg](https://voltapeptides.com/product/bpc-157-5mg), [10mg](https://voltapeptides.com/product/bpc-157-10mg), [hub](https://voltapeptides.com/peptides/bpc-157), [library](https://voltapeptides.com/research/compounds/bpc-157) |
| Selank | 7 | 0 | 0 | 0 | none | [10mg](https://voltapeptides.com/product/selank-10mg), [hub](https://voltapeptides.com/peptides/selank) |
| Semax | 7 | 1 | 0 | 0 | the N-terminal Met | [10mg](https://voltapeptides.com/product/semax-10mg), [hub](https://voltapeptides.com/peptides/semax) |
| MOTS-c | 16 | 2 | 0 | 1 | two Met and a Trp, the most of any short peptide here | [10mg](https://voltapeptides.com/product/mots-c-10mg), [20mg](https://voltapeptides.com/product/mots-c-20mg), [hub](https://voltapeptides.com/peptides/mots-c) |
| DSIP | 9 | 0 | 0 | 1 | one Trp | [10mg](https://voltapeptides.com/product/dsip-10mg), [hub](https://voltapeptides.com/peptides/dsip) |
| Epithalon | 4 | 0 | 0 | 0 | one Asp-Gly | [10mg](https://voltapeptides.com/product/epithalon-10mg), [50mg](https://voltapeptides.com/product/epithalon-50mg), [hub](https://voltapeptides.com/peptides/epithalon) |
| AOD-9604 | 16 | 0 | 2 | 0 | one disulfide | [10mg](https://voltapeptides.com/product/aod-9604-10mg), [hub](https://voltapeptides.com/peptides/aod-9604) |
| IGF-1 LR3 | 83 | 3 | 6 | 0 | three disulfides, three Met, one Asn-Gly | [1mg](https://voltapeptides.com/product/igf-1-lr3-1mg), [hub](https://voltapeptides.com/peptides/igf-1-lr3) |
| Humanin | 24 | 1 | 1 | 0 | a free Cys and a Met | [10mg](https://voltapeptides.com/product/humanin-10mg) |
| KPV | 3 | 0 | 0 | 0 | none | [10mg](https://voltapeptides.com/product/kpv-10mg), [hub](https://voltapeptides.com/peptides/kpv) |

Copper peptides add a metal centre to the picture, and the catalogue stores them protected from both light and moisture: see [GHK-Cu 50mg](https://voltapeptides.com/product/ghk-cu-50mg) and the [copper peptides](https://voltapeptides.com/catalog?type=copper-peptides) group. Blends are stored to the needs of their most sensitive component: see the [peptide blends](https://voltapeptides.com/catalog?type=peptide-blends). Short [bioregulators](https://voltapeptides.com/catalog?type=bioregulators) such as Vesugen and Pinealon carry no oxidation-labile residue at all.

## Columns

| Column | Meaning |
|---|---|
| `compound_id`, `name`, `composition_group` | Identity and catalogue group. The GLP class is named by research code (GLP-1 SM, GLP-2 TZ, GLP-3 RT). |
| `supplied_as` | Lyophilised powder, or a solution in a sealed vial |
| `storage_temperature` | `-20 °C` or `2 to 8 °C`, from the product page |
| `protect_from_light`, `protect_from_moisture` | `yes` where the product page says so, otherwise `not stated` |
| `freezing` | `avoid repeated freeze-thaw cycles`, `do not freeze`, or `not stated` |
| `transit` | Whether the powder is stated to be stable at room temperature for shipping |
| `catalogue_storage_text` | The product page's storage sentences for the stored material, verbatim apart from spelling |
| `sequence_one_letter` | One-letter sequence, filled only when every residue is one of the twenty standard amino acids |
| `met`, `cys`, `trp` | Oxidation-labile residue counts |
| `sulfur_atoms` | Sulfur atoms in the molecular formula |
| `asn_gly`, `asn_ser`, `gln_gly`, `asp_gly`, `asp_pro` | Degradation-prone dipeptide motifs |
| `n_terminal_gln` | Whether the chain starts with Gln |
| `sequence_note` | Why the residue columns are blank, when they are |
| `product_urls`, `hub_url`, `library_url` | Source pages |

**A blank residue count is not a zero.** The counts are filled only for sequences made entirely of standard residues. Acylated, amidated, cyclic, multi-chain and D-residue sequences are left blank with the reason in `sequence_note`, because counting the residues a reader happens to recognise would describe part of a molecule as if it were the whole. Use `sulfur_atoms` for those.

## Validate

```bash
node scripts/validate.mjs
```

No dependencies. It recomputes every residue and motif count from its sequence and checks the sulfur balance against the formula.

## Related

- [Peptide Chemistry Toolkit](https://github.com/teamcobleio-cyber/Peptide-Chemistry-Toolkit): the strict sequence reader used to fill the residue columns.
- [Peptide Reference Dataset](https://github.com/teamcobleio-cyber/Peptide-Reference-Dataset): formulas, masses and CAS numbers for the same compounds.

## Licence

Data: [CC BY 4.0](LICENSE). Please credit "Volta Peptides, Lyophilised Peptide Storage Reference" with a link to [voltapeptides.com](https://voltapeptides.com/).

For research use only. Nothing here is medical advice.
