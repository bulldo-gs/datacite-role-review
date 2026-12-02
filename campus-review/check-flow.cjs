// Run from the practice ZIP or the repository. This fixture never opens a network connection.
const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const source = fs.readFileSync(path.join(__dirname, '../DataCiteRoles.gs'));
const tsv = fs.readFileSync(path.join(__dirname, '../practice.tsv'));
const sha = data => crypto.createHash('sha256').update(data).digest('hex');
assert.equal(sha(source), 'bfe38c91e7a26a58448129339bf98cb95eede58e6355605d5b94147fa34842bd');
assert.equal(sha(tsv), '77a30fb450cd66efa1386d3477b6960db1170e8af11801aad71ac6b85cc71779');
const org = '000000001';
const other = '000000002';
const doi = '10.99999/example-a';
const record = {data: {attributes: {creators: [{
  nameType: 'Organizational',
  nameIdentifiers: [{nameIdentifierScheme: 'ROR', nameIdentifier: org}],
  affiliation: [{affiliationIdentifierScheme: 'ROR', affiliationIdentifier: org}]
}]}}};
const calls = [];
let status = 200;
const runtime = vm.createContext({UrlFetchApp: {
  fetch(url, options) {
    const request = {url, options: JSON.parse(JSON.stringify(options))};
    calls.push(request);
    return {getResponseCode: () => status, getContentText: () => JSON.stringify(record)};
  }
}});
vm.runInContext(source.toString(), runtime, {filename: 'DataCiteRoles.gs'});
const rows = [
  [doi, org, 'Fictional learner A'],
  [doi, other, 'Fictional learner B']
];
for (const [rowIndex, row] of rows.entries()) {
  // Equivalent to =DATACITE_ROLES(A2,B2). C here simulates an unrelated cell.
  const result = runtime.DATACITE_ROLES(row[0], row[1]);
  assert.deepEqual(Array.from(result[0]), rowIndex === 0 ?
    ['Matched', 'Matched', 1] : ['No matching identifier', 'No matching identifier', 1]);
  assert.equal(calls.length, rowIndex + 1);
  assert.deepEqual(calls[rowIndex], {
    url: 'https://api.datacite.org/dois/10.99999/example-a?affiliation=true',
    options: {headers: {Accept: 'application/vnd.api+json'}, muteHttpExceptions: true}
  });
  console.log('Fixture row', rowIndex + 1, '|', Array.from(result[0]).join(' | '));
}
console.log('Same outgoing GET for both rows. Captured URL:', calls[0].url);
assert.throws(() => runtime.DATACITE_ROLES(doi, 'Fictional learner C'), /Supply one public/);
assert.equal(calls.length, 2);
status = 503;
assert.throws(() => runtime.DATACITE_ROLES(doi, org), /503.*unknown/);
console.log('Invalid ROR produced no call. A 503 left the result unknown.');
