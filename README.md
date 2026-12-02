# Did the university create the dataset?

A university can create a dataset itself. It can also appear as an affiliation of a creator. A repository report that checks only affiliations can miss organizational creators. A report that adds the two counts can count a single DOI twice.

## Try two records in Google Sheets

1. Download [the exercise files](https://github.com/bulldo-gs/datacite-role-review/releases/tag/v1.0.0). Import `practice.tsv` into a blank spreadsheet, choosing **Tab** as the separator.
2. Open **Extensions → Apps Script**, paste the contents of `DataCiteRoles.gs` into the bound project and save. Return to the sheet.
3. Enter `=DATACITE_ROLES(A2,B2)` in C2. After three results appear, enter `=DATACITE_ROLES(A3,B3)` in C3. If your locale uses a semicolon as the function argument separator, use `=DATACITE_ROLES(A2;B2)`.
4. In the ShakeMovie row, Princeton appears as an organizational creator and as an affiliation. In the HydroDiff row, Princeton appears only as an affiliation. Both rows concern the [same institution](https://ror.org/00hx57361). Count two distinct DOIs across the rows. Adding the individual role matches would give three.
5. Replace a DOI or try another ROR. A missing match means the specified identifier was absent from those creator fields. A name entered without an identifier can still describe the same organization. Contributors and publishers use separate fields. A lookup error leaves the result unknown.

The function reads public DOI metadata from DataCite. The DOI you enter is sent to DataCite. The ROR comparison takes place inside Apps Script. Use one formula per distinct DOI. Columns C and D show role matches and E counts each successfully reviewed row once. Duplicate DOI rows would need to be removed before totaling E.

## Inspect the records

- [ShakeMovie record with affiliation identifiers](https://api.datacite.org/dois/10.17611/dp/23119472?affiliation=true)
- [HydroDiff record with affiliation identifiers](https://api.datacite.org/dois/10.34770/gmd6-aj05?affiliation=true)
- [How DataCite connects organizations to research outputs](https://support.datacite.org/docs/connecting-to-organizations)
- [EarthScope’s account of working with creator identifiers](https://doi.org/10.71938/t5bn-bm23)

For a related catalog exercise, [import a historical society as a single creator in Zotero](https://bulldo.gs/jobs/document-review/#local-history-catalog).

## Review for classroom use

Which worksheet fields leave Google when a student checks a DOI? Follow the two formula arguments, repeat the comparison offline, and see what changes if a later version adds a student name or sends results elsewhere. [Campus reviewer’s worksheet guide](campus-review/README.md)
