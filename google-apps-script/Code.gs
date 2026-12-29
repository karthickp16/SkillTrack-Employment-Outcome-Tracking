/** SkillTrack shared demo data store.
 * Deploy as a Web App: Execute as Me; access: Anyone.
 * DEMO DATA ONLY: this endpoint is public and is not suitable for personal/confidential records.
 */
const SHEET_NAME = "SkillTrackData";
function getSheet_() {
  const props = PropertiesService.getScriptProperties();
  let id = props.getProperty("SKILLTRACK_SHEET_ID");
  if (!id) {
    const ss = SpreadsheetApp.create("SkillTrack Shared Demo Database");
    id = ss.getId();
    props.setProperty("SKILLTRACK_SHEET_ID", id);
    const sh = ss.getSheets()[0];
    sh.setName(SHEET_NAME);
    sh.getRange("A1:B1").setValues([["STATE_JSON", "LAST_UPDATED"]]);
    Logger.log("Created SkillTrack database: " + ss.getUrl());
  }
  const ss = SpreadsheetApp.openById(id);
  let sh = ss.getSheetByName(SHEET_NAME);
  if (!sh) sh = ss.insertSheet(SHEET_NAME);
  return sh;
}
function doGet(e) {
  const sh = getSheet_();
  const raw = sh.getRange("A2").getValue();
  const state = raw ? JSON.parse(raw) : null;
  const payload = { state: state, updatedAt: sh.getRange("B2").getDisplayValue() };
  const callback = e && e.parameter && e.parameter.callback;
  const json = JSON.stringify(payload);
  if (callback && /^[A-Za-z_$][0-9A-Za-z_$]*$/.test(callback)) {
    return ContentService.createTextOutput(callback + "(" + json + ");")
      .setMimeType(ContentService.MimeType.JAVASCRIPT);
  }
  return ContentService.createTextOutput(json).setMimeType(ContentService.MimeType.JSON);
}
function doPost(e) {
  const body = JSON.parse(e.postData.contents || "{}");
  if (!body.state || !Array.isArray(body.state.trainees) || !Array.isArray(body.state.followups)) {
    throw new Error("Invalid SkillTrack data payload.");
  }
  const sh = getSheet_();
  sh.getRange("A1:B2").setValues([
    ["STATE_JSON", "LAST_UPDATED"],
    [JSON.stringify(body.state), new Date()]
  ]);
  return ContentService.createTextOutput(JSON.stringify({ ok: true }))
    .setMimeType(ContentService.MimeType.JSON);
}
/** Run once from the Apps Script editor to create the shared spreadsheet. */
function setupSkillTrackDatabase() {
  const sh = getSheet_();
  Logger.log(sh.getParent().getUrl());
}