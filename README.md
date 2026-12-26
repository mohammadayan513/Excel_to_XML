# STR-F Studio — Excel to XML Converter

A static, browser-only STR-F Excel-to-XML converter. It processes workbooks locally in the browser; workbook contents are not sent to an application server.

## GitHub Pages deployment

1. Create a **Public** GitHub repository (or use a private repository if your GitHub plan supports Pages for it).
2. Extract this ZIP on your computer.
3. Upload **all the contents of this folder** to the repository root. `index.html` must be directly in the root, alongside `style.css`, `favicon.svg`, `js/`, `lib/`, and `resources/`.
4. In GitHub, open **Settings → Pages**.
5. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/(root)`, then Save.
6. Wait for the Pages deployment to finish. Your site URL will be shown in Settings → Pages.

Do not upload the ZIP itself as the website. Do not put the files inside an extra `strf/` folder in the repository.

## Employee workflow

1. Download the Blank Excel Workbook from the **Download files** tab and complete its sheets.
2. Use the Sample Excel Workbook only as an example; its records are fictional.
3. Upload the completed `.xlsx` workbook in the Converter tab.
4. Review Workbook Checks and XSD Validation. XML download is enabled only when both pass.
5. Upload the generated XML through your goAML Transactions workflow, following your institution's procedures.

## Validation scope

- Workbook checks cover workbook structure, required data, row links, duplicate identifiers and unsupported populated columns.
- XML is generated and validated against the bundled `FMU_goAML_Schema_5.0.2.xml` supplied for this project (or an XSD explicitly selected by the operator).
- The application does **not** supplement that XSD with external FMU guideline code lists or other external rules. The supplied XSD is the sole validation source for XML structure and schema constraints.
- Passing local XSD validation does not guarantee acceptance by a live goAML portal. Confirm requirements with your institution and the relevant portal before operational use.

## Privacy and safe hosting

The site is static, but a public GitHub Pages site is visible to anyone with its URL. Never commit real customer data, completed workbooks, generated STR-F XML reports, credentials, or other confidential files. Only publish the application code, supplied schema, and fictional sample template if you are authorized to do so. Users should download and handle generated reports according to their institution's secure-data procedures.

## Files

- `index.html` — website entry point.
- `style.css` — styling.
- `js/` — workbook parsing, XML mapping and validation flow.
- `lib/` — browser-side dependencies, including XLSX and XML/XSD validation libraries.
- `resources/` — blank/sample workbooks, supplied XSD and sample XML reference.

## Run locally

Serve this folder over HTTP (browser ES modules and WebAssembly require HTTP):

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`.

## Dependency note

`lib/xlsx.full.min.js` is the SheetJS browser build bundled with this project. Review third-party dependency provenance and licensing with your IT/security team before production use.
