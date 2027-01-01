// Paste into script.google.com while signed in as AdventraTraveler@gmail.com.
// Deploy > New deployment > Web app. Execute as: Me. Who has access: Anyone.
const SECRET = 'SCRIPT_SECRET';
const TO = 'AdventraTraveler@gmail.com';

function doPost(e) {
  const data = JSON.parse(e.postData.contents);
  if (data.secret !== SECRET) return ContentService.createTextOutput('refused');
  const r = data.request;
  const lines = ['Reference: ADV-' + r.ref, 'Type: ' + r.type, 'Name: ' + r.name, 'Phone: ' + (r.phone || '-'), 'Email: ' + (r.email || '-'), 'Reply by: ' + r.reply_by];
  if (r.about_name) lines.push('About: ' + r.about_name);
  Object.keys(r.answers || {}).forEach(function (key) { lines.push(key + ': ' + r.answers[key]); });
  const mail = { to: TO, subject: 'New request ADV-' + r.ref + ' from ' + r.name, body: lines.join('\n') };
  if (r.email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(r.email)) mail.replyTo = r.email;
  MailApp.sendEmail(mail);
  return ContentService.createTextOutput('sent');
}

// Run this once in the editor to allow sending, and to check the inbox.
function testEmail() {
  MailApp.sendEmail(TO, 'Adventra email test', 'Requests from your website will arrive here.');
}
