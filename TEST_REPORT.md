# STR-F Converter test report — 25 December 2026

## Tests run on this build

| Test | Result |
|---|---|
| ZIP/source integrity | Pass; archive contents inspected and repackaged. |
| Blank workbook | Pass; 12 sheets present, data-entry sheets empty, instructions and code lists present. |
| Sample workbook | Pass; one STR-F report, one transaction, FROM and TO My Client account records, signatories and required linked rows. |
| Workbook-to-XML conversion | Pass; one XML generated with zero workbook-mapping errors. |
| FMU Phase-I strict validation | Pass on the supplied fictional sample; zero strict errors. |
| Business-account mapping | Pass on a synthetic business-account workbook after completing required My Client person fields; entity, signatory and related-person records map successfully. |
| Optional blanks | Pass; blank optional fields are omitted, with no empty XML elements in the generated sample. |
| Missing required value | Pass negative test; removing `transactionnumber` produces a sheet/row/field error. |
| Invalid code in wrong category | Pass negative test; `FTCHQ` is not accepted as a transaction type even though it is a valid funds code. |
| FMU channel code correction | Pass; `TMTFT` is accepted for transaction channel by FMU Guidelines v2; `TMFTF` is rejected by the FMU strict code list. |
| Original supplied STR-F XML example | Pass; exact original file is included as download button 4 and validates against the supplied 5.0.2 XSD. |
| Generated Phase-I XML vs supplied XSD | Expected fail on four enumeration errors only: `transaction_type_code=TTMFT`, `transaction_status=TSMCM`, and `account_category=ACMPA` on both My Client accounts. No other XSD errors. |

## Important schema/code-list mismatch

The supplied 5.0.2 XSD is unchanged. It allows only `---` for transaction type, transaction status and account category, while FMU Guidelines v2 requires actual values. The supplied XSD also lists `TMFTF` for FI-to-FI channel while FMU Guidelines v2 lists `TMTFT`. The converter now validates values against the exact FMU field-specific code list and only identifies an XSD mismatch as a known conflict when the value is valid for that exact field. A value that is valid in some other code category cannot bypass validation.

The My Client person XSD requires `mothers_name`, while the FMU guideline table labels it optional. The workbook marks it required for the supplied XSD 5.0.2 My Client person branch so the generated XML is structurally complete under that schema.

## Not verified / remaining release checks

- Official SheetJS vendor distribution: pending. The bundled library is a third-party republication of SheetJS 0.20.3. The official CDN hostname could not be resolved from this environment; `tools/fetch_sheetjs.py` is included for a machine with official CDN access.
- Browser end-to-end test: attempted, but the execution environment blocked Chromium navigation to the local test server (`ERR_BLOCKED_BY_ADMINISTRATOR`). The workbook conversion and XML generation logic were tested directly; the interactive browser upload/download still needs testing on the employee workstation.
- Firefox and Safari: not tested.
- Current FMU portal-specific XSD: not independently obtained/authenticated. The user's supplied XSD is bundled unchanged.
- goAML Test environment and live portal acceptance: not tested; no report was submitted.

## Release status

This build implements the one-page browser-only workflow, the four labelled resource downloads, workbook mapping, required/optional checks, FMU Phase-I code checks, XML generation, and XSD validation. It is **not certified or confirmed for live filing** until the institution tests the generated XML in FMU's goAML Test environment, confirms the current schema/code lists with FMU, and approves the bundled SheetJS dependency.


## Correction after sample workbook test
- Fixed the sample workbook's `transaction_type_code`, `transaction_status`, and `account_category` values to `---`, matching the bundled XSD enumerations.
- Relabeled those three columns as `FIXED – DO NOT CHANGE` in both templates.
- Added early workbook validation for any other value in those columns.
- JavaScript syntax and ZIP integrity are checked in the final packaging step; full end-to-end browser conversion must still be tested after deployment.
