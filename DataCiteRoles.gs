/**
 * Check a public DataCite DOI for a university's ROR in two creator fields.
 * Returns three cells: organizational creator, creator affiliation, records reviewed.
 * @param {string} doi A DataCite DOI, such as 10.17611/dp/23119472.
 * @param {string} ror ROR identifier or https://ror.org URL.
 * @return {Array<Array<*>>}
 * @customfunction
 */
function DATACITE_ROLES(doi, ror) {
  const id = String(doi).trim().replace(/^https?:\/\/doi\.org\//i, '');
  const institution = rorId_(ror);
  if (!institution || !/^10\.\d{4,9}\/[^\s?#]+$/i.test(id)) {
    throw new Error('Supply one public DataCite DOI and one ROR identifier.');
  }
  const path = id.split('/').map(encodeURIComponent).join('/');
  const response = UrlFetchApp.fetch('https://api.datacite.org/dois/' + path + '?affiliation=true', {
    headers: {Accept: 'application/vnd.api+json'},
    muteHttpExceptions: true
  });
  if (response.getResponseCode() !== 200) {
    throw new Error('DataCite returned ' + response.getResponseCode() + '. Match status unknown.');
  }
  const creators = JSON.parse(response.getContentText()).data.attributes.creators;
  if (!Array.isArray(creators)) throw new Error('Creator metadata unavailable.');
  return [reviewCreatorRoles_(creators, institution)];
}

function rorId_(value) {
  const id = String(value || '').trim().toLowerCase().replace(/^https?:\/\/ror\.org\//, '').replace(/\/$/, '');
  return /^0[0-9a-hj-km-np-tv-z]{6}[0-9]{2}$/.test(id) ? id : '';
}

function reviewCreatorRoles_(creators, institution) {
  const creator = creators.some(person =>
    person.nameType === 'Organizational' && (person.nameIdentifiers || []).some(field =>
      rorId_(field.nameIdentifier) === institution && String(field.nameIdentifierScheme).toUpperCase() === 'ROR'
    )
  );
  const affiliation = creators.some(person => (person.affiliation || []).some(field =>
    field && rorId_(field.affiliationIdentifier) === institution && String(field.affiliationIdentifierScheme).toUpperCase() === 'ROR'
  ));
  return [creator ? 'Matched' : 'No matching identifier', affiliation ? 'Matched' : 'No matching identifier', 1];
}
