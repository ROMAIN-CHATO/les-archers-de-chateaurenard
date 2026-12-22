
/*
 * Modèle de réception des inscriptions.
 * 1. Créer un Google Sheet privé réservé au bureau.
 * 2. Extensions > Apps Script, coller ce fichier.
 * 3. Renseigner SHEET_ID et les adresses du bureau.
 * 4. Déployer comme application web et limiter l'accès selon la politique du club.
 */
const SHEET_ID = "A_COMPLETER";
const NOTIFY_EMAILS = ["bureau@exemple.fr"]; // Remplacer par les adresses autorisées.

function doPost(e) {
  const data = JSON.parse(e.postData.contents);
  const sheet = SpreadsheetApp.openById(SHEET_ID).getSheets()[0];
  if (sheet.getLastRow() === 0) sheet.appendRow(["Date", "Concours", "Nom", "Club", "Licence", "Catégorie", "Arme", "Départ", "E-mail", "Téléphone", "Commentaire"]);
  sheet.appendRow([new Date(), data.concours, data.nom, data.club, data.licence, data.categorie, data.arme, data.depart, data.email, data.telephone, data.commentaire]);
  MailApp.sendEmail(NOTIFY_EMAILS.join(","), "Nouvelle inscription concours", "Nouvelle préinscription de " + data.nom + " pour " + data.concours + ".");
  return ContentService.createTextOutput(JSON.stringify({ok:true})).setMimeType(ContentService.MimeType.JSON);
}
