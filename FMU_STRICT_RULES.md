# FMU Phase-I STR-F strict validation

**Source documents**
- FMU, *goAML Guidelines for STR-Automation Phase-1*, Version 2, updated 22 December 2025.
- FMU, *STR-F Reporting under goAML Automation Project FAQs*, last updated 24 December 2025.

## Scope

This converter enforces the Phase-I intra-bank account-to-account (A2A) XML workflow. The FAQ identifies Phase-I scenarios as Personal Account → Personal Account, Business Account → Personal Account, and Business Account → Business Account. Inter-bank and cash automation are later phases; this build does not claim to cover those later phases.

## Blocking requirements

| Applies to | Required validation |
|---|---|
| Workbook | One STR-F report per workbook; at least one transaction; maximum 1,000 transactions; unique REPORT_ID and Transaction_ID; valid row links. |
| Every transaction | transactionnumber, transaction_location, date_transaction, teller (branch code), authorized (city), transmode_code, amount_local, transaction_type_code and transaction_status. |
| Both transaction sides | One t_from_my_client and one t_to_my_client; both must be My Client accounts for Phase-I A2A. |
| FROM side | from_funds_code and from_country; from_funds_comment when funds code is FTOTH. |
| TO side | to_funds_code, to_country and to_account; to_funds_comment when funds code is FTOTH. |
| Each My Client account | institution_name; institution_code or swift; institution_country; branch; account_category; account; currency_code; account_name; iban; at least one signatory; opened; balance; date_balance. |
| Each signatory | t_person details. At most one signatory may have is_primary=true. |
| My Client person/signatory/director | gender, first_name, last_name, birthdate, ssn or passport_number, nationality1, at least one phone, at least one address and occupation. passport_country is required when passport_number is supplied. |
| Business account (ACMBA) | Linked ENTITIES row with name, incorporation_legal_form, incorporation_number, business, phone, address and at least one related person/director. Related people are entered as separate PERSONS rows with Person_Relationship and Entity_Role. |
| Code lists | FMU v2 codes for funds, transaction channel/type/status, account category/type/status, identifier, contact/communication, entity legal form, item type and account/entity person roles. |

## FMU guideline code lists

The workbook `CODE_LISTS` sheet contains the reference values. The converter enforces the relevant FMU v2 code lists in `js/fmu.js` and also runs XSD validation. Country and currency enumeration checks are left to the selected XSD.

## Known supplied-XSD conflict

The user-supplied `FMU_goAML_Schema_5.0.2.xml` allows only `---` for `transaction_type_code`, `transaction_status` and `account_category`. FMU Guidelines v2 require values such as `TTMFT`, `TSMCM` and `ACMPA`/`ACMBA`; `---` is not a valid FMU guideline code. The XSD also omits some guideline values in funds type, transaction item type, communication type, entity legal form and entity person role (for example `FTOTH`, `TIEQP`, `COOTH`, `ETOTH`, `ERBEO` and `EROTH`). The application never changes the supplied XSD and never substitutes `---`.

If (and only if) all workbook and FMU strict checks pass and the only XSD failures are recognized FMU code-list values rejected by the supplied XSD, the app allows an XML download with a prominent warning. It does **not** call XSD validation successful. Any other XSD error blocks download. Selecting a compatible current FMU XSD should remove this exception.

## Important limits

- The current official STR-F automation XSD was not obtained or authenticated in this build environment. The supplied 5.0.2 XSD is retained unchanged.
- FMU's public circular lists an official sample XML bundle. The FAQ also says reporting entities can generate scenario-specific sample XML and schema from goAML Web after completing a report. This environment could not download the public ZIP or access a goAML account.
- A locally generated XML is not evidence of acceptance by the live FMU portal. FMU says goAML Test environment submissions are for development/testing and do not satisfy statutory reporting obligations.
- The app does not automate inter-bank or cash transaction reporting, related-account structures, or later-phase scenarios.


## Verified code-list correction

FMU Guidelines v2 §4.5 uses `TMTFT` for FI-to-FI transaction channel. The supplied goAML 5.0.2 XSD instead lists `TMFTF`; the converter validates `TMTFT` against the FMU guide and flags the corresponding XSD enumeration mismatch rather than treating it as a valid XSD pass.
