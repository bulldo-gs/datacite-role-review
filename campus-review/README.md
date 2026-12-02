# What leaves the lab’s worksheet?

A repository librarian wants students to tell whether an institution **created** a dataset or **appears in a creator’s affiliation**. The instructor gives them a public DOI and a target institution’s ROR identifier. Here is what a campus reviewer can verify before deciding whether to use the exercise in class.

**Decision for the released exercise.** The live formula sends the DOI to DataCite. The comparison against the target ROR runs in Google Apps Script. A reviewer who needs to evaluate the role logic without sharing even the DOI can run the same source against an offline synthetic record.

[Download the reviewer kit](https://github.com/bulldo-gs/datacite-role-review/releases/tag/2026-12-02-campus-review)

## Follow one row

The [original release](https://github.com/bulldo-gs/datacite-role-review/releases/tag/v1.0.0) supplies a TSV for import and a script for the sheet’s bound project. The instructor enters `=DATACITE_ROLES(A2,B2)` in C2.

| Stage | What the reviewer can inspect |
| --- | --- |
| Campus workbook | A2 contains the public DOI, B2 the target ROR. Google processes both as formula arguments. C2:E2 display two role decisions and the number of records reviewed. The released formula reads just its two arguments. |
| Outbound lookup | The code constructs an HTTPS GET to `api.datacite.org/dois/<encoded DOI>?affiliation=true`. It sets an Accept header and supplies no request body, credential, spreadsheet ID, target ROR, or adjacent cells. Google’s network supplies transport information. The DOI can reveal what the lab is looking up. |
| Response | Google’s runtime receives DataCite’s public record, which can include creator names and affiliations. The function compares the creator identifiers with the target ROR and returns the three result cells. The script contains no storage or logging calls. |
| Campus configuration | Review sharing, copy and export rights, who can edit the bound project, allowed services, and retention for the actual campus Workspace environment. The source check cannot establish provider log retention, institutional access policies or approval. |
| Offline replay | With Node.js installed locally, the included checker substitutes an in-memory response for the Google URL Fetch service. It reads local copies of the released files. Two ROR choices change the worksheet result while producing exactly the same proposed HTTP request. |

The released script uses `UrlFetchApp`. Google documents the `https://www.googleapis.com/auth/script.external_request` scope for this service. The scope permits external requests broadly. The pinned code constructs its initial request to the DataCite host. Apps Script follows redirects by default. Both supplied public DOI URLs returned a direct HTTP 200 when checked December 2, 2026. The release includes no manifest or Marketplace installation. In the intended bound project, open **Overview → Project OAuth Scopes**, review other files and triggers, and record the scopes actually displayed. Google permits URL Fetch in a Sheets custom function. [Google URL Fetch reference](https://developers.google.com/apps-script/reference/url-fetch/url-fetch-app) · [Project scopes](https://developers.google.com/apps-script/concepts/scopes) · [Custom functions](https://developers.google.com/apps-script/guides/sheets/functions)

## Reproduce the boundary without internet access

Extract the reviewer kit to a local folder. Open a terminal there and run the following command. It needs Node.js and its built-in modules.

```sh
node campus-review/check-flow.cjs
```

The checker verifies the SHA-256 fingerprints of both original release files. It then executes the actual custom function twice, supplying a fictional DOI and two illustrative identifier strings. The first row yields **Matched / Matched / 1**. The alternate ROR yields **No matching identifier / No matching identifier / 1**. The captured request is identical. An invalid ROR stops before a fetch, and a simulated unavailable API leaves the result unknown. An adjacent, fictional learner label is never passed to the function. The checker tests the arguments supplied to Google’s fetch service. It cannot inspect runtime-added transport headers.

For a spreadsheet-only classroom exercise, open **offline-role-review.xlsx** in a local spreadsheet application. Its two synthetic records and ordinary formulas work from the cells in the file. Change the yellow target cell as directed. The worksheet illustrates the identifier comparison using a small fixture; the Node checker runs the released code. Opening the workbook in a hosted spreadsheet service puts its contents in that service.

## When the lesson changes

| Instructor’s proposal | Review decision |
| --- | --- |
| Add a student name in a separate column | The existing formula still passes only A and B. The workbook now stores identifiable data. Revisit access, retention and the need for the name before collecting it. |
| Put a student code or name inside a DOI-looking string | The DOI text is included in the request path. The function checks its form, without determining whether it is public or contains identifying text. Limit the live inputs to known public DOIs. |
| Send a row, name, or result to a lab webhook | Stop and review the proposed revision. Identify the recipient, exact fields, purpose, authentication, retention, and deletion arrangements. The v1.0.0 test describes the existing formula only. No webhook is part of this exercise. |

The University of Connecticut describes a software review for unlicensed course tools, including free ones. Michigan LSA asks instructors to identify what instructors and students enter and whether the tool integrates with Canvas. EDUCAUSE describes HECVAT as a broader vendor-risk questionnaire covering areas including privacy, accessibility and cybersecurity. This handoff documents the worksheet behavior that a reviewer can reproduce. Each campus makes its own adoption decision. [UConn software review](https://edtech.uconn.edu/software-security-review/) · [Michigan LSA review](https://lsa.umich.edu/technology-services/services/learning-teaching-consulting/instructional-tools/using-software-not-already-licensed.html) · [EDUCAUSE HECVAT](https://www.educause.edu/higher-education-community-vendor-assessment-toolkit)
